import {
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  CreditCard,
  Lock,
  ShieldCheck,
  ShoppingBag,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckoutForm } from '../components/checkout/CheckoutForm';
import { OrderSummary } from '../components/checkout/OrderSummary';
import { LuxuryButton } from '../components/common/LuxuryButton';
import { PageTransition } from '../components/common/PageTransition';
import { SectionHeading } from '../components/common/SectionHeading';
import { Seo } from '../components/common/Seo';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import {
  createRazorpayOrderApi,
  reportPaymentFailureApi,
  simulateDevPaymentApi,
  verifyRazorpayPaymentApi,
} from '../services/api';
import { extractApiError } from '../services/http';
import { formatCurrency } from '../utils/formatters';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  pinCode: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const INDIAN_PHONE_REGEX = /^[6-9]\d{9}$/;
const INDIAN_PIN_REGEX = /^[1-9]\d{5}$/;

function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export function CheckoutPage() {
  const { user, isAuthenticated, login, register } = useAuth();
  const { items, subtotal, shippingCharges, total, syncCartFromServer } = useCart();

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [paymentMessage, setPaymentMessage] = useState(null); // { type: 'error'|'info', text }
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [verifyingPayment, setVerifyingPayment] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  // Active test-simulation session when real Razorpay keys are not yet in server/.env
  const [simModalSession, setSimModalSession] = useState(null);

  // Quick inline auth for guest shoppers
  const [authMode, setAuthMode] = useState('login');
  const [authFields, setAuthFields] = useState({ name: '', email: '', phone: '', password: '' });
  const [authFeedback, setAuthFeedback] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  useEffect(() => {
    if (!user) return;
    setFormData((prev) => ({
      fullName: prev.fullName || user.name || '',
      email: prev.email || user.email || '',
      phone: prev.phone || user.phone || '',
      address: prev.address || user.address?.line1 || '',
      city: prev.city || user.address?.city || '',
      state: prev.state || user.address?.state || '',
      pinCode: prev.pinCode || user.address?.pinCode || '',
    }));
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    let cleaned = value;
    if (name === 'phone' || name === 'pinCode') {
      cleaned = value.replace(/\D/g, '');
    }
    setFormData((prev) => ({ ...prev, [name]: cleaned }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!EMAIL_REGEX.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!INDIAN_PHONE_REGEX.test(formData.phone.trim())) {
      nextErrors.phone = 'Enter a valid 10-digit Indian mobile number starting with 6–9.';
    }
    if (!formData.address.trim() || formData.address.trim().length < 8) {
      nextErrors.address = 'Please enter your complete house/street address.';
    }
    if (!formData.city.trim()) {
      nextErrors.city = 'Please enter your city.';
    }
    if (!formData.state.trim()) {
      nextErrors.state = 'Please select your state.';
    }
    if (!INDIAN_PIN_REGEX.test(formData.pinCode.trim())) {
      nextErrors.pinCode = 'Enter a valid 6-digit Indian PIN code (cannot start with 0).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleInlineAuth = async (e) => {
    e.preventDefault();
    setAuthFeedback('');
    setAuthBusy(true);
    try {
      const res =
        authMode === 'login'
          ? await login({ email: authFields.email, password: authFields.password })
          : await register(authFields);

      if (!res.ok) {
        setAuthFeedback(res.error);
      }
    } finally {
      setAuthBusy(false);
    }
  };

  const openRealRazorpayModal = async ({ order, paymentSession }) => {
    const loaded = await loadRazorpayScript();
    if (!loaded || !window.Razorpay) {
      setPaymentMessage({
        type: 'error',
        text: 'Could not load Razorpay Checkout script. Please check your network and try again.',
      });
      return;
    }

    const rzp = new window.Razorpay({
      key: paymentSession.keyId,
      amount: paymentSession.amount,
      currency: paymentSession.currency,
      name: 'RICHKIDD Perfumes',
      description: `Order ${order.orderNumber} · Batch 001`,
      order_id: paymentSession.razorpayOrderId,
      prefill: {
        name: formData.fullName,
        email: formData.email,
        contact: formData.phone,
      },
      theme: {
        color: '#C6A15B',
      },
      handler: async (response) => {
        setVerifyingPayment(true);
        try {
          const verifiedOrder = await verifyRazorpayPaymentApi({
            orderId: order._id,
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
          });
          setConfirmedOrder(verifiedOrder);
          await syncCartFromServer();
        } catch (err) {
          setPaymentMessage({
            type: 'error',
            text: extractApiError(err, 'Payment signature verification failed.'),
          });
        } finally {
          setVerifyingPayment(false);
        }
      },
      modal: {
        ondismiss: async () => {
          await reportPaymentFailureApi({
            orderId: order._id,
            reason: 'Razorpay checkout closed by user.',
            cancelledByUser: true,
          }).catch(() => {});
          setPaymentMessage({
            type: 'info',
            text: 'Payment was cancelled. Your cart items are still saved—you can try again anytime.',
          });
        },
      },
    });

    rzp.on('payment.failed', async (resp) => {
      const reason = resp?.error?.description || 'Payment failed at Razorpay.';
      await reportPaymentFailureApi({
        orderId: order._id,
        reason,
        cancelledByUser: false,
      }).catch(() => {});
      setPaymentMessage({
        type: 'error',
        text: `Payment failed: ${reason}. No stock was deducted and your cart is intact.`,
      });
    });

    rzp.open();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setPaymentMessage(null);
    if (!isAuthenticated || items.length === 0 || isSubmitting) return;
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const idempotencyKey = `rzp_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
      const { order, paymentSession } = await createRazorpayOrderApi({
        shippingAddress: formData,
        idempotencyKey,
      });

      if (paymentSession.mode === 'razorpay') {
        await openRealRazorpayModal({ order, paymentSession });
      } else {
        setSimModalSession({ order, paymentSession });
      }
    } catch (err) {
      setPaymentMessage({
        type: 'error',
        text: extractApiError(err, 'Could not initiate payment. Please try again.'),
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSimSuccess = async () => {
    if (!simModalSession) return;
    setVerifyingPayment(true);
    try {
      const verifiedOrder = await simulateDevPaymentApi(simModalSession.order._id);
      setSimModalSession(null);
      setConfirmedOrder(verifiedOrder);
      await syncCartFromServer();
    } catch (err) {
      setSimModalSession(null);
      setPaymentMessage({
        type: 'error',
        text: extractApiError(err, 'Test payment verification failed.'),
      });
    } finally {
      setVerifyingPayment(false);
    }
  };

  const handleSimFailOrCancel = async (cancelledByUser) => {
    if (!simModalSession) return;
    setVerifyingPayment(true);
    try {
      await reportPaymentFailureApi({
        orderId: simModalSession.order._id,
        reason: cancelledByUser
          ? 'Payment cancelled by customer.'
          : 'Simulated card/UPI failure in Razorpay Test Mode.',
        cancelledByUser,
      });
      setSimModalSession(null);
      setPaymentMessage({
        type: cancelledByUser ? 'info' : 'error',
        text: cancelledByUser
          ? 'Payment cancelled. Your cart items are still saved so you can retry.'
          : 'Payment failed in test mode. Order marked failed and no stock was deducted.',
      });
    } finally {
      setVerifyingPayment(false);
    }
  };

  if (confirmedOrder) {
    return (
      <PageTransition>
        <Seo
          title="Order Confirmed | RICHKIDD Perfumes"
          description="Your RICHKIDD Perfumes order confirmation."
          canonicalPath="/checkout"
          noIndex
        />
        <div className="mx-auto max-w-3xl px-6 pt-32 pb-24 lg:px-10 lg:pt-40">
          <div className="border border-[#C6A15B]/40 bg-[#1C1A17] p-8 sm:p-12">
            <div className="flex items-center gap-3 text-[#C6A15B]">
              <CheckCircle2 className="h-7 w-7" />
              <span className="font-mono text-xs uppercase tracking-[0.24em]">
                Payment Verified &amp; Order Confirmed
              </span>
            </div>

            <h1 className="mt-4 font-serif text-4xl font-light text-[#F2EBDD]">
              Thank you, {confirmedOrder.shippingAddress.fullName}.
            </h1>
            <p className="mt-3 text-sm font-light leading-relaxed text-[#A89F91]">
              Order{' '}
              <span className="font-mono text-[#C6A15B]">{confirmedOrder.orderNumber}</span>{' '}
              is <strong className="font-normal text-[#F2EBDD]">PAID &amp; CONFIRMED</strong> for
              delivery to{' '}
              <strong className="font-normal text-[#F2EBDD]">
                {confirmedOrder.shippingAddress.city}, {confirmedOrder.shippingAddress.state} –{' '}
                {confirmedOrder.shippingAddress.pinCode}
              </strong>
              .
            </p>

            {confirmedOrder.razorpayPaymentId && (
              <p className="mt-3 font-mono text-[11px] text-[#A89F91]">
                Payment Reference: <span className="text-[#F2EBDD]">{confirmedOrder.razorpayPaymentId}</span>
              </p>
            )}

            <div className="mt-8 space-y-3 border-y border-[#F2EBDD]/10 py-6 text-sm">
              {confirmedOrder.items.map((item) => (
                <div key={item.sku} className="flex justify-between text-[#F2EBDD]">
                  <span>
                    {item.name} ({item.size}) × {item.quantity}
                  </span>
                  <span>{formatCurrency(item.priceAtPurchase * item.quantity)}</span>
                </div>
              ))}
              <div className="flex justify-between border-t border-[#F2EBDD]/10 pt-3 font-medium text-[#C6A15B]">
                <span>Total Paid (INR)</span>
                <span>{formatCurrency(confirmedOrder.totalAmount)}</span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <LuxuryButton to="/account" variant="gold" icon={ArrowUpRight}>
                View My Orders
              </LuxuryButton>
              <LuxuryButton to="/shop" variant="outline">
                Continue Shopping
              </LuxuryButton>
            </div>
          </div>
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <Seo
        title="Secure Checkout | RICHKIDD Perfumes"
        description="Complete your RICHKIDD Perfumes order securely with Razorpay."
        canonicalPath="/checkout"
        noIndex
      />
      <div className="mx-auto max-w-7xl px-6 pt-32 pb-24 lg:px-10 lg:pt-40">
        <Link
          to="/cart"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#A89F91] transition-colors hover:text-[#C6A15B]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Cart</span>
        </Link>

        <SectionHeading
          eyebrow="Secure Checkout · Razorpay INR"
          title="Shipping & Payment"
          subtitle="Enter your delivery address in India and complete your payment securely via Razorpay."
          className="mt-6"
        />

        {items.length === 0 ? (
          <div className="mt-12 flex flex-col items-center border border-[#F2EBDD]/10 bg-[#1C1A17] px-6 py-16 text-center">
            <ShoppingBag className="h-9 w-9 stroke-[1.2] text-[#C6A15B]/70" />
            <h2 className="mt-5 font-serif text-3xl font-light text-[#F2EBDD]">
              Your cart is empty.
            </h2>
            <p className="mt-2 max-w-md text-sm font-light text-[#A89F91]">
              Please add at least one RICHKIDD perfume to your cart before
              proceeding to checkout.
            </p>
            <LuxuryButton
              to="/shop"
              variant="gold"
              icon={ArrowUpRight}
              className="mt-7"
            >
              Shop Perfumes
            </LuxuryButton>
          </div>
        ) : (
          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              {!isAuthenticated ? (
                <div className="border border-[#C6A15B]/35 bg-[#1C1A17] p-6 sm:p-8">
                  <div className="flex items-center gap-2.5 text-[#C6A15B]">
                    <Lock className="h-4 w-4" />
                    <span className="font-mono text-[10px] uppercase tracking-[0.24em]">
                      Sign In Required for Payment &amp; Tracking
                    </span>
                  </div>
                  <h2 className="mt-2 font-serif text-2xl font-light text-[#F2EBDD]">
                    {authMode === 'login' ? 'Sign in to pay' : 'Create a quick account'}
                  </h2>
                  <p className="mt-1 text-xs text-[#A89F91]">
                    Your current cart items will stay saved automatically.
                  </p>

                  <div className="mt-5 flex gap-3 border-b border-[#F2EBDD]/10 pb-4">
                    <button
                      type="button"
                      onClick={() => { setAuthMode('login'); setAuthFeedback(''); }}
                      className={`px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] cursor-pointer ${
                        authMode === 'login'
                          ? 'bg-[#C6A15B] text-[#080808]'
                          : 'border border-[#F2EBDD]/20 text-[#A89F91]'
                      }`}
                    >
                      Sign In
                    </button>
                    <button
                      type="button"
                      onClick={() => { setAuthMode('register'); setAuthFeedback(''); }}
                      className={`px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] cursor-pointer ${
                        authMode === 'register'
                          ? 'bg-[#C6A15B] text-[#080808]'
                          : 'border border-[#F2EBDD]/20 text-[#A89F91]'
                      }`}
                    >
                      Create Account
                    </button>
                  </div>

                  <form onSubmit={handleInlineAuth} className="mt-5 space-y-4">
                    {authMode === 'register' && (
                      <div className="grid gap-4 sm:grid-cols-2">
                        <input
                          type="text"
                          required
                          placeholder="Full Name"
                          value={authFields.name}
                          onChange={(e) => setAuthFields((p) => ({ ...p, name: e.target.value }))}
                          className="w-full border border-[#F2EBDD]/20 bg-[#080808] px-4 py-3 text-sm text-[#F2EBDD] focus:border-[#C6A15B] focus:outline-none"
                        />
                        <input
                          type="tel"
                          placeholder="10-digit Mobile (optional)"
                          maxLength={10}
                          value={authFields.phone}
                          onChange={(e) => setAuthFields((p) => ({ ...p, phone: e.target.value.replace(/\D/g, '') }))}
                          className="w-full border border-[#F2EBDD]/20 bg-[#080808] px-4 py-3 text-sm text-[#F2EBDD] focus:border-[#C6A15B] focus:outline-none"
                        />
                      </div>
                    )}
                    <input
                      type="email"
                      required
                      placeholder="Email address"
                      value={authFields.email}
                      onChange={(e) => setAuthFields((p) => ({ ...p, email: e.target.value }))}
                      className="w-full border border-[#F2EBDD]/20 bg-[#080808] px-4 py-3 text-sm text-[#F2EBDD] focus:border-[#C6A15B] focus:outline-none"
                    />
                    <input
                      type="password"
                      required
                      minLength={6}
                      placeholder="Password (min 6 characters)"
                      value={authFields.password}
                      onChange={(e) => setAuthFields((p) => ({ ...p, password: e.target.value }))}
                      className="w-full border border-[#F2EBDD]/20 bg-[#080808] px-4 py-3 text-sm text-[#F2EBDD] focus:border-[#C6A15B] focus:outline-none"
                    />
                    {authFeedback && <p className="text-xs text-red-400">{authFeedback}</p>}
                    <button
                      type="submit"
                      disabled={authBusy}
                      className="w-full bg-[#C6A15B] px-6 py-3.5 font-mono text-xs uppercase tracking-[0.22em] text-[#080808] hover:bg-[#D9B878] disabled:opacity-50 cursor-pointer"
                    >
                      {authBusy ? 'Please wait...' : authMode === 'login' ? 'Sign In & Continue' : 'Register & Continue'}
                    </button>
                  </form>
                </div>
              ) : (
                <>
                  {paymentMessage && (
                    <div
                      role="alert"
                      className={`flex items-start gap-3 border px-5 py-4 text-sm ${
                        paymentMessage.type === 'error'
                          ? 'border-red-400/50 bg-red-950/30 text-red-300'
                          : 'border-[#C6A15B]/45 bg-[#1C1A17] text-[#F2EBDD]'
                      }`}
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A15B]" />
                      <span>{paymentMessage.text}</span>
                    </div>
                  )}

                  {verifyingPayment && (
                    <div className="flex items-center gap-3 border border-[#C6A15B]/40 bg-[#1C1A17] px-5 py-4 text-sm text-[#C6A15B]">
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-[#C6A15B] border-t-transparent" />
                      <span>Verifying Razorpay payment signature securely...</span>
                    </div>
                  )}

                  <CheckoutForm
                    formData={formData}
                    errors={errors}
                    onChange={handleChange}
                    onSubmit={handleSubmit}
                    isSubmitting={isSubmitting || verifyingPayment}
                  />
                </>
              )}
            </div>

            <div className="lg:col-span-5">
              <OrderSummary
                items={items}
                subtotal={subtotal}
                shippingCharges={shippingCharges}
                total={total}
              />
            </div>
          </div>
        )}
      </div>

      {/* Razorpay Test Mode Simulator Modal (rendered only when merchant keys are not yet configured in server/.env) */}
      {simModalSession && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md border border-[#C6A15B]/45 bg-[#1C1A17] p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-[#F2EBDD]/10 pb-4">
              <div className="flex items-center gap-2.5">
                <CreditCard className="h-5 w-5 text-[#C6A15B]" />
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C6A15B]">
                    Razorpay Test Mode
                  </span>
                  <h3 className="font-serif text-xl text-[#F2EBDD]">
                    RICHKIDD Perfumes
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleSimFailOrCancel(true)}
                aria-label="Cancel payment"
                className="p-1.5 text-[#A89F91] hover:text-[#F2EBDD] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 border border-[#F2EBDD]/10 bg-[#080808] p-4">
              <div className="flex justify-between text-xs text-[#A89F91]">
                <span>Order Number</span>
                <span className="font-mono text-[#F2EBDD]">
                  {simModalSession.order.orderNumber}
                </span>
              </div>
              <div className="mt-2 flex justify-between text-xs text-[#A89F91]">
                <span>Gateway Order ID</span>
                <span className="font-mono text-[#C6A15B]">
                  {simModalSession.paymentSession.razorpayOrderId}
                </span>
              </div>
              <div className="mt-3 flex items-baseline justify-between border-t border-[#F2EBDD]/10 pt-3">
                <span className="font-mono text-xs uppercase text-[#A89F91]">
                  Payable Amount
                </span>
                <span className="font-serif text-2xl text-[#F2EBDD]">
                  {formatCurrency(simModalSession.order.totalAmount)}
                </span>
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-[#A89F91]">
              Test-mode simulation active because real Razorpay merchant keys are
              not set in <code className="text-[#C6A15B]">server/.env</code>. Test
              signature verification, failed payments, or cancellation below:
            </p>

            <div className="mt-6 space-y-2.5">
              <button
                type="button"
                disabled={verifyingPayment}
                onClick={handleSimSuccess}
                className="flex w-full items-center justify-center gap-2 bg-[#C6A15B] px-5 py-3.5 font-mono text-xs uppercase tracking-[0.2em] text-[#080808] hover:bg-[#D9B878] disabled:opacity-50 cursor-pointer"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>{verifyingPayment ? 'Verifying...' : 'Complete Test Payment'}</span>
              </button>

              <button
                type="button"
                disabled={verifyingPayment}
                onClick={() => handleSimFailOrCancel(false)}
                className="w-full border border-red-400/40 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-red-300 hover:bg-red-950/40 cursor-pointer"
              >
                Simulate Payment Failure
              </button>

              <button
                type="button"
                disabled={verifyingPayment}
                onClick={() => handleSimFailOrCancel(true)}
                className="w-full border border-[#F2EBDD]/20 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#A89F91] hover:text-[#F2EBDD] cursor-pointer"
              >
                Cancel Payment
              </button>
            </div>
          </div>
        </div>
      )}
    </PageTransition>
  );
}
