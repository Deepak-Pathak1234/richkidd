import { ArrowRight, ArrowUpRight, ShieldCheck, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CartItem } from '../components/cart/CartItem';
import { LuxuryButton } from '../components/common/LuxuryButton';
import { PageTransition } from '../components/common/PageTransition';
import { SectionHeading } from '../components/common/SectionHeading';
import { Seo } from '../components/common/Seo';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/formatters';

export function CartPage() {
  const {
    items,
    itemCount,
    subtotal,
    shippingCharges,
    total,
    maxQuantity,
    setItemQuantity,
    removeItem,
    clearCart,
  } = useCart();

  return (
    <PageTransition>
      <Seo
        title="Shopping Cart | RICHKIDD Perfumes"
        description="Review your selected RICHKIDD Batch 001 fragrances."
        canonicalPath="/cart"
        noIndex
      />
      <div className="mx-auto max-w-7xl px-6 pt-32 pb-24 lg:px-10 lg:pt-40">
        <SectionHeading
          eyebrow="Shopping Cart"
          title={`Your Bag (${itemCount} ${itemCount === 1 ? 'Item' : 'Items'})`}
          subtitle="Review your selected Batch 001 perfumes, adjust quantities, or proceed to checkout."
        />

        {items.length === 0 ? (
          <div className="mt-14 flex flex-col items-center border border-[#F2EBDD]/10 bg-[#1C1A17] px-6 py-16 text-center">
            <div className="flex h-16 w-16 items-center justify-center border border-[#C6A15B]/30 bg-[#080808]">
              <ShoppingBag className="h-7 w-7 stroke-[1.3] text-[#C6A15B]" />
            </div>
            <h2 className="mt-6 font-serif text-3xl font-light text-[#F2EBDD]">
              Your shopping cart is empty.
            </h2>
            <p className="mt-3 max-w-md text-sm font-light text-[#A89F91]">
              Explore our four 20ml Eau De Parfum signatures—Alpha, Main
              Character, Soft Petals, and Badass Diva.
            </p>
            <LuxuryButton
              to="/shop"
              variant="gold"
              icon={ArrowUpRight}
              className="mt-8"
            >
              Continue Shopping
            </LuxuryButton>
          </div>
        ) : (
          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="divide-y divide-[#F2EBDD]/10 border border-[#F2EBDD]/10 bg-[#1C1A17]">
                {items.map((item) => (
                  <CartItem
                    key={item.sku}
                    item={item}
                    maxQuantity={maxQuantity}
                    onQuantityChange={setItemQuantity}
                    onRemove={removeItem}
                  />
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <Link
                  to="/shop"
                  className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C6A15B] hover:underline"
                >
                  ← Continue Shopping
                </Link>
                <button
                  type="button"
                  onClick={clearCart}
                  className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A89F91] hover:text-[#C6A15B] cursor-pointer"
                >
                  Clear Cart
                </button>
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="border border-[#C6A15B]/30 bg-[#1C1A17] p-7">
                <h2 className="font-serif text-2xl font-light text-[#F2EBDD]">
                  Cart Summary
                </h2>

                <div className="mt-6 space-y-3 border-y border-[#F2EBDD]/10 py-5 text-sm">
                  <div className="flex justify-between text-[#A89F91]">
                    <span>Total Items</span>
                    <span className="text-[#F2EBDD]">{itemCount}</span>
                  </div>
                  <div className="flex justify-between text-[#A89F91]">
                    <span>Subtotal</span>
                    <span className="text-[#F2EBDD]">{formatCurrency(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#A89F91]">
                    <span>Shipping (Pan-India)</span>
                    <span className="text-[#C6A15B]">
                      {shippingCharges === 0 ? 'Free' : formatCurrency(shippingCharges)}
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex items-baseline justify-between">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#A89F91]">
                    Total Price
                  </span>
                  <span className="font-serif text-3xl text-[#F2EBDD]">
                    {formatCurrency(total)}
                  </span>
                </div>

                <Link
                  to="/checkout"
                  className="mt-6 flex w-full items-center justify-center gap-2.5 bg-[#C6A15B] px-6 py-4 font-mono text-xs uppercase tracking-[0.22em] text-[#080808] transition-colors hover:bg-[#D9B878]"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <div className="mt-5 border border-[#C6A15B]/20 bg-[#080808] p-4">
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A15B]" />
                    <p className="text-xs font-light leading-relaxed text-[#A89F91]">
                      100% genuine Batch 001 glass bottles packed safely for
                      delivery across India.
                    </p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        )}
      </div>
    </PageTransition>
  );
}
