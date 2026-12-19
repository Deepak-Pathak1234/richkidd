import { ArrowUpRight, Heart, LogOut, Package, Shield, ShoppingBag, User } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { PageTransition } from '../components/common/PageTransition';
import { SectionHeading } from '../components/common/SectionHeading';
import { Seo } from '../components/common/Seo';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import {
  adminFetchCustomersApi,
  adminFetchOrdersApi,
  adminFetchProductsApi,
  adminToggleProductActiveApi,
  adminUpdateOrderStatusApi,
  adminUpdateStockApi,
  fetchMyOrdersApi,
} from '../services/api';
import { formatCurrency } from '../utils/formatters';

export function AccountPage() {
  const { user, isAuthenticated, isAdmin, loading, login, register, logout } = useAuth();
  const { itemCount, total } = useCart();
  const { wishlistCount } = useWishlist();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const redirectTarget = searchParams.get('redirect');

  const [authMode, setAuthMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);

  // Admin panel state
  const [adminTab, setAdminTab] = useState('products');
  const [adminProducts, setAdminProducts] = useState([]);
  const [adminOrders, setAdminOrders] = useState([]);
  const [adminCustomers, setAdminCustomers] = useState([]);
  const [adminStatusMsg, setAdminStatusMsg] = useState('');

  useEffect(() => {
    if (!isAuthenticated) {
      setOrders([]);
      return;
    }
    setOrdersLoading(true);
    fetchMyOrdersApi()
      .then(setOrders)
      .catch(() => setOrders([]))
      .finally(() => setOrdersLoading(false));
  }, [isAuthenticated]);

  useEffect(() => {
    if (!isAdmin) return;
    Promise.all([
      adminFetchProductsApi(),
      adminFetchOrdersApi(),
      adminFetchCustomersApi(),
    ])
      .then(([prods, ords, custs]) => {
        setAdminProducts(prods);
        setAdminOrders(ords);
        setAdminCustomers(custs);
      })
      .catch(() => {});
  }, [isAdmin]);

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSubmitting(true);
    try {
      const result =
        authMode === 'login'
          ? await login({ email: form.email, password: form.password })
          : await register(form);
      if (!result.ok) {
        setErrorMsg(result.error);
      } else {
        setForm({ name: '', email: '', phone: '', password: '' });
        if (redirectTarget && result.user?.role === 'admin') {
          navigate(redirectTarget, { replace: true });
        }
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleStockAdjust = async (product, delta) => {
    const nextStock = Math.max(0, (product.stock || 0) + delta);
    const updated = await adminUpdateStockApi(product.id, nextStock);
    setAdminProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    setAdminStatusMsg(`Updated ${updated.name} stock to ${updated.stock}.`);
  };

  const handleToggleActive = async (product) => {
    const updated = await adminToggleProductActiveApi(product.id, !product.isActive);
    setAdminProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    setAdminStatusMsg(
      `${updated.name} is now ${updated.isActive ? 'active' : 'deactivated'}.`
    );
  };

  const handleOrderStatus = async (orderId, orderStatus) => {
    const updated = await adminUpdateOrderStatusApi(orderId, orderStatus);
    setAdminOrders((prev) => prev.map((o) => (o._id === updated._id ? updated : o)));
    setAdminStatusMsg(`Order ${updated.orderNumber} updated to ${updated.orderStatus}.`);
  };

  if (loading) {
    return (
      <PageTransition>
        <div className="mx-auto max-w-5xl px-6 pt-36 pb-24">
          <div className="h-40 animate-pulse bg-[#1C1A17]" />
        </div>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <Seo
        title="My Account | RICHKIDD Perfumes"
        description="Sign in, manage your RICHKIDD account, and review your orders."
        canonicalPath="/account"
        noIndex
      />
      <div className="mx-auto max-w-6xl px-6 pt-32 pb-24 lg:px-10 lg:pt-40">
        {!isAuthenticated ? (
          <div className="mx-auto max-w-md border border-[#C6A15B]/30 bg-[#1C1A17] p-7 sm:p-9">
            <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#C6A15B]">
              RICHKIDD Account
            </span>
            <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-light text-[#F2EBDD]">
              {authMode === 'login' ? 'Sign In' : 'Create Account'}
            </h1>
            <p className="mt-2 text-xs text-[#A89F91]">
              Save your cart, wishlist, and track your Batch 001 orders.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-2 border-b border-[#F2EBDD]/10 pb-5">
              <button
                type="button"
                onClick={() => { setAuthMode('login'); setErrorMsg(''); }}
                className={`py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] cursor-pointer ${
                  authMode === 'login'
                    ? 'bg-[#C6A15B] text-[#080808]'
                    : 'border border-[#F2EBDD]/15 text-[#A89F91]'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => { setAuthMode('register'); setErrorMsg(''); }}
                className={`py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] cursor-pointer ${
                  authMode === 'register'
                    ? 'bg-[#C6A15B] text-[#080808]'
                    : 'border border-[#F2EBDD]/15 text-[#A89F91]'
                }`}
              >
                Register
              </button>
            </div>

            <form onSubmit={handleAuthSubmit} className="mt-6 space-y-4">
              {authMode === 'register' && (
                <>
                  <div>
                    <label className="mb-1 block font-mono text-[10px] uppercase tracking-[0.18em] text-[#A89F91]">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                      placeholder="e.g. Rohan Verma"
                      className="w-full border border-[#F2EBDD]/20 bg-[#080808] px-4 py-3 text-sm text-[#F2EBDD] focus:border-[#C6A15B] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block font-mono text-[10px] uppercase tracking-[0.18em] text-[#A89F91]">
                      Mobile Number (10 digits)
                    </label>
                    <input
                      type="tel"
                      maxLength={10}
                      value={form.phone}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, phone: e.target.value.replace(/\D/g, '') }))
                      }
                      placeholder="9876543210"
                      className="w-full border border-[#F2EBDD]/20 bg-[#080808] px-4 py-3 text-sm text-[#F2EBDD] focus:border-[#C6A15B] focus:outline-none"
                    />
                  </div>
                </>
              )}

              <div>
                <label className="mb-1 block font-mono text-[10px] uppercase tracking-[0.18em] text-[#A89F91]">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                  placeholder="you@example.com"
                  className="w-full border border-[#F2EBDD]/20 bg-[#080808] px-4 py-3 text-sm text-[#F2EBDD] focus:border-[#C6A15B] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block font-mono text-[10px] uppercase tracking-[0.18em] text-[#A89F91]">
                  Password *
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={form.password}
                  onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
                  placeholder="Minimum 6 characters"
                  className="w-full border border-[#F2EBDD]/20 bg-[#080808] px-4 py-3 text-sm text-[#F2EBDD] focus:border-[#C6A15B] focus:outline-none"
                />
              </div>

              {errorMsg && <p className="text-xs text-red-400">{errorMsg}</p>}

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-[#C6A15B] px-6 py-3.5 font-mono text-xs uppercase tracking-[0.22em] text-[#080808] transition-colors hover:bg-[#D9B878] disabled:opacity-50 cursor-pointer"
              >
                {submitting
                  ? 'Please wait...'
                  : authMode === 'login'
                  ? 'Sign In'
                  : 'Create Account'}
              </button>
            </form>
          </div>
        ) : (
          <>
            <div className="flex flex-col justify-between gap-6 border-b border-[#F2EBDD]/10 pb-8 sm:flex-row sm:items-end">
              <SectionHeading
                eyebrow={isAdmin ? 'Admin & Member Account' : 'Member Account'}
                title={`Welcome, ${user.name}`}
                subtitle={`${user.email}${user.phone ? ` · ${user.phone}` : ''}`}
              />

              <div className="flex flex-wrap items-center gap-3">
                {isAdmin && (
                  <Link
                    to="/admin"
                    className="inline-flex items-center gap-2 bg-[#C6A15B] px-5 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#080808] transition-colors hover:bg-[#D9B878]"
                  >
                    <Shield className="h-3.5 w-3.5" />
                    <span>Open Admin Dashboard</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                )}
                <button
                  type="button"
                  onClick={logout}
                  className="inline-flex items-center gap-2 border border-[#F2EBDD]/20 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#F2EBDD] transition-colors hover:border-[#C6A15B] hover:text-[#C6A15B] cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              <div className="border border-[#F2EBDD]/10 bg-[#1C1A17] p-6">
                <User className="h-5 w-5 text-[#C6A15B]" />
                <p className="mt-4 font-serif text-2xl font-light text-[#F2EBDD]">
                  {user.role === 'admin' ? 'Administrator' : 'Member'}
                </p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#A89F91]">
                  Verified Session
                </p>
              </div>

              <Link
                to="/wishlist"
                className="border border-[#F2EBDD]/10 bg-[#1C1A17] p-6 transition-colors hover:border-[#C6A15B]/55"
              >
                <Heart className="h-5 w-5 text-[#C6A15B]" />
                <p className="mt-4 font-serif text-2xl font-light text-[#F2EBDD]">
                  Wishlist ({wishlistCount})
                </p>
                <p className="mt-1 text-xs text-[#A89F91]">View saved perfumes</p>
              </Link>

              <Link
                to="/cart"
                className="border border-[#F2EBDD]/10 bg-[#1C1A17] p-6 transition-colors hover:border-[#C6A15B]/55"
              >
                <ShoppingBag className="h-5 w-5 text-[#C6A15B]" />
                <p className="mt-4 font-serif text-2xl font-light text-[#F2EBDD]">
                  Bag ({itemCount}) · {formatCurrency(total)}
                </p>
                <p className="mt-1 text-xs text-[#A89F91]">Review cart or checkout</p>
              </Link>
            </div>

            {/* My Orders */}
            <section className="mt-14">
              <div className="mb-6 flex items-center gap-3">
                <Package className="h-5 w-5 text-[#C6A15B]" />
                <h2 className="font-serif text-3xl font-light text-[#F2EBDD]">
                  My Orders
                </h2>
              </div>

              {ordersLoading ? (
                <div className="h-32 animate-pulse bg-[#1C1A17]" />
              ) : orders.length === 0 ? (
                <div className="border border-[#F2EBDD]/10 bg-[#1C1A17] p-8 text-sm text-[#A89F91]">
                  You have not placed any orders yet.{' '}
                  <Link to="/shop" className="text-[#C6A15B] hover:underline">
                    Browse our 4 perfumes →
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div
                      key={order._id}
                      className="border border-[#F2EBDD]/10 bg-[#1C1A17] p-6"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F2EBDD]/10 pb-4">
                        <div>
                          <span className="font-mono text-xs text-[#C6A15B]">
                            {order.orderNumber}
                          </span>
                          <p className="mt-1 text-xs text-[#A89F91]">
                            {new Date(order.createdAt).toLocaleDateString('en-IN', {
                              day: 'numeric',
                              month: 'short',
                              year: 'numeric',
                            })}{' '}
                            · {order.shippingAddress.city}, {order.shippingAddress.state}
                          </p>
                        </div>
                        <div className="text-right">
                          <span className="font-serif text-2xl text-[#F2EBDD]">
                            {formatCurrency(order.totalAmount)}
                          </span>
                          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C6A15B]">
                            Order: {order.orderStatus} · Payment: {order.paymentStatus}
                          </p>
                        </div>
                      </div>
                      <ul className="mt-4 space-y-1.5 text-sm text-[#F2EBDD]/85">
                        {order.items.map((item) => (
                          <li key={item.sku} className="flex justify-between">
                            <span>
                              {item.name} ({item.size}) × {item.quantity}
                            </span>
                            <span>{formatCurrency(item.priceAtPurchase * item.quantity)}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Admin Management Panel */}
            {isAdmin && (
              <section className="mt-16 border-t border-[#C6A15B]/30 pt-14">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Shield className="h-5 w-5 text-[#C6A15B]" />
                    <h2 className="font-serif text-3xl font-light text-[#F2EBDD]">
                      Admin Console
                    </h2>
                  </div>

                  <div className="flex gap-2">
                    {['products', 'orders', 'customers'].map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setAdminTab(tab)}
                        className={`px-4 py-2 font-mono text-[10px] uppercase tracking-[0.18em] cursor-pointer ${
                          adminTab === tab
                            ? 'bg-[#C6A15B] text-[#080808]'
                            : 'border border-[#F2EBDD]/20 text-[#A89F91]'
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>

                {adminStatusMsg && (
                  <p className="mb-4 font-mono text-xs text-[#C6A15B]">
                    {adminStatusMsg}
                  </p>
                )}

                {adminTab === 'products' && (
                  <div className="space-y-3">
                    {adminProducts.map((p) => (
                      <div
                        key={p.id}
                        className="flex flex-wrap items-center justify-between gap-4 border border-[#F2EBDD]/10 bg-[#1C1A17] p-4"
                      >
                        <div>
                          <span className="font-mono text-[10px] text-[#C6A15B]">
                            {p.code} · {p.categoryKey}
                          </span>
                          <p className="font-serif text-xl text-[#F2EBDD]">
                            {p.name} ({formatCurrency(p.basePrice)})
                          </p>
                        </div>
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="font-mono text-xs text-[#A89F91]">
                            Stock: <strong className="text-[#F2EBDD]">{p.stock}</strong>
                          </span>
                          <button
                            type="button"
                            onClick={() => handleStockAdjust(p, -1)}
                            className="border border-[#F2EBDD]/20 px-2.5 py-1 text-xs text-[#F2EBDD] cursor-pointer"
                          >
                            -1
                          </button>
                          <button
                            type="button"
                            onClick={() => handleStockAdjust(p, 5)}
                            className="border border-[#C6A15B]/40 px-2.5 py-1 text-xs text-[#C6A15B] cursor-pointer"
                          >
                            +5
                          </button>
                          <button
                            type="button"
                            onClick={() => handleToggleActive(p)}
                            className="border border-[#F2EBDD]/20 px-3 py-1 font-mono text-[10px] uppercase text-[#F2EBDD] cursor-pointer"
                          >
                            {p.isActive ? 'Deactivate' : 'Activate'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {adminTab === 'orders' && (
                  <div className="space-y-3">
                    {adminOrders.map((ord) => (
                      <div
                        key={ord._id}
                        className="flex flex-wrap items-center justify-between gap-4 border border-[#F2EBDD]/10 bg-[#1C1A17] p-4"
                      >
                        <div>
                          <p className="font-mono text-xs text-[#C6A15B]">
                            {ord.orderNumber} · {ord.user?.email}
                          </p>
                          <p className="text-sm text-[#F2EBDD]">
                            {formatCurrency(ord.totalAmount)} · {ord.shippingAddress.city}
                          </p>
                        </div>
                        <select
                          value={ord.orderStatus}
                          onChange={(e) => handleOrderStatus(ord._id, e.target.value)}
                          className="border border-[#C6A15B]/40 bg-[#080808] px-3 py-2 font-mono text-xs text-[#F2EBDD] cursor-pointer"
                        >
                          {['pending', 'confirmed', 'packed', 'shipped', 'delivered', 'cancelled'].map(
                            (st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            )
                          )}
                        </select>
                      </div>
                    ))}
                  </div>
                )}

                {adminTab === 'customers' && (
                  <div className="space-y-3">
                    {adminCustomers.length === 0 ? (
                      <p className="text-sm text-[#A89F91]">No registered customers yet.</p>
                    ) : (
                      adminCustomers.map((c) => (
                        <div
                          key={c._id}
                          className="flex items-center justify-between border border-[#F2EBDD]/10 bg-[#1C1A17] p-4 text-sm"
                        >
                          <div>
                            <p className="text-[#F2EBDD]">{c.name}</p>
                            <p className="font-mono text-xs text-[#A89F91]">{c.email}</p>
                          </div>
                          <span className="font-mono text-xs text-[#C6A15B]">
                            {c.phone || 'No phone'}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </section>
            )}
          </>
        )}
      </div>
    </PageTransition>
  );
}
