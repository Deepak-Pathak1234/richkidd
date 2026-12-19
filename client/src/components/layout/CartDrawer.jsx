import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { formatCurrency } from '../../utils/formatters';

export function CartDrawer() {
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    subtotal,
    total,
    itemCount,
    maxQuantity,
  } = useCart();

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm"
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Shopping Cart"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 300 }}
            className="fixed top-0 right-0 bottom-0 z-50 flex w-full max-w-md flex-col border-l border-[#C6A15B]/25 bg-[#080808] text-[#F2EBDD]"
          >
            <div className="flex items-center justify-between border-b border-[#F2EBDD]/10 px-6 py-5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[#C6A15B]">
                  RICHKIDD Perfumes
                </p>
                <h2 className="mt-0.5 font-serif text-2xl font-light text-[#F2EBDD]">
                  Your Bag ({itemCount})
                </h2>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close bag drawer"
                className="border border-[#F2EBDD]/15 p-2 text-[#A89F91] transition-colors hover:border-[#C6A15B] hover:text-[#F2EBDD] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ShoppingBag className="h-9 w-9 stroke-[1.2] text-[#C6A15B]/60" />
                  <p className="mt-4 font-serif text-2xl font-light text-[#F2EBDD]">
                    Your shopping bag is empty.
                  </p>
                  <p className="mt-2 max-w-xs text-sm font-light text-[#A89F91]">
                    Check out our 4 Batch 001 perfumes in handy 20ml bottles.
                  </p>
                  <Link
                    to="/shop"
                    onClick={closeDrawer}
                    className="mt-6 border border-[#C6A15B]/50 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#C6A15B] transition-colors hover:bg-[#C6A15B] hover:text-[#080808]"
                  >
                    Shop Perfumes
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-[#F2EBDD]/10">
                  {items.map((item) => (
                    <li key={item.sku} className="flex gap-4 py-5 first:pt-0">
                      <Link
                        to={`/product/${item.slug}`}
                        onClick={closeDrawer}
                        className="h-24 w-20 shrink-0 overflow-hidden border border-[#F2EBDD]/10 bg-[#0D0C0A] p-1.5"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-contain"
                        />
                      </Link>

                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C6A15B]">
                              {item.code} · {item.size}
                            </span>
                            <h3 className="font-serif text-lg font-light text-[#F2EBDD]">
                              {item.name}
                            </h3>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.sku)}
                            aria-label={`Remove ${item.name}`}
                            className="text-[#A89F91] transition-colors hover:text-[#C6A15B] cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-[#F2EBDD]/15 bg-[#1C1A17]">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.sku, -1)}
                              aria-label="Decrease quantity"
                              className="p-1.5 text-[#A89F91] hover:text-[#F2EBDD] cursor-pointer"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="px-3 font-mono text-xs text-[#F2EBDD]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              disabled={item.quantity >= maxQuantity}
                              onClick={() => updateQuantity(item.sku, 1)}
                              aria-label="Increase quantity"
                              className="p-1.5 text-[#A89F91] hover:text-[#F2EBDD] disabled:opacity-30 cursor-pointer"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <span className="font-serif text-lg text-[#F2EBDD]">
                            {formatCurrency(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-[#F2EBDD]/10 bg-[#1C1A17] px-6 py-6">
                <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.18em] text-[#A89F91]">
                  <span>Subtotal</span>
                  <span className="text-[#F2EBDD]">{formatCurrency(subtotal)}</span>
                </div>
                <div className="mt-2 flex items-center justify-between font-mono text-xs uppercase tracking-[0.18em] text-[#A89F91]">
                  <span>Delivery Across India</span>
                  <span className="text-[#C6A15B]">Free</span>
                </div>
                <div className="mt-3 flex items-baseline justify-between border-t border-[#F2EBDD]/10 pt-3">
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#F2EBDD]/80">
                    Total
                  </span>
                  <span className="font-serif text-2xl text-[#F2EBDD]">
                    {formatCurrency(total)}
                  </span>
                </div>

                <div className="mt-5 grid gap-2.5">
                  <Link
                    to="/checkout"
                    onClick={closeDrawer}
                    className="flex w-full items-center justify-center gap-2.5 bg-[#C6A15B] px-6 py-3.5 font-mono text-xs uppercase tracking-[0.22em] text-[#080808] transition-colors hover:bg-[#D9B878]"
                  >
                    <span>Proceed to Checkout</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/cart"
                    onClick={closeDrawer}
                    className="flex w-full items-center justify-center border border-[#F2EBDD]/20 px-6 py-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#F2EBDD] transition-colors hover:border-[#C6A15B] hover:text-[#C6A15B]"
                  >
                    View Shopping Cart
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
