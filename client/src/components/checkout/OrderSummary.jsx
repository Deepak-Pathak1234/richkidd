import { ShieldCheck } from 'lucide-react';
import { formatCurrency } from '../../utils/formatters';

export function OrderSummary({ items, subtotal, shippingCharges = 0, total }) {
  return (
    <aside className="border border-[#C6A15B]/30 bg-[#1C1A17] p-6 sm:p-7">
      <h2 className="font-serif text-2xl font-light text-[#F2EBDD]">
        Order Summary
      </h2>

      <ul className="mt-5 divide-y divide-[#F2EBDD]/10 border-t border-[#F2EBDD]/10">
        {items.map((item) => (
          <li key={item.sku} className="flex items-center gap-4 py-4">
            <div className="flex h-16 w-14 shrink-0 items-center justify-center border border-[#F2EBDD]/10 bg-[#0D0C0A] p-1">
              <img
                src={item.image}
                alt={item.name}
                className="h-full w-full object-contain"
              />
            </div>

            <div className="flex-1 min-w-0">
              <p className="truncate font-serif text-lg font-light text-[#F2EBDD]">
                {item.name}
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A89F91]">
                {item.size} × {item.quantity} ({formatCurrency(item.price)} each)
              </p>
            </div>

            <span className="font-serif text-lg text-[#F2EBDD]">
              {formatCurrency(item.price * item.quantity)}
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-2 space-y-3 border-y border-[#F2EBDD]/10 py-5 text-sm">
        <div className="flex justify-between text-[#A89F91]">
          <span>Subtotal</span>
          <span className="text-[#F2EBDD]">{formatCurrency(subtotal)}</span>
        </div>
        <div className="flex justify-between text-[#A89F91]">
          <span>Shipping Charges</span>
          <span className="text-[#C6A15B]">
            {shippingCharges === 0 ? 'Free' : formatCurrency(shippingCharges)}
          </span>
        </div>
      </div>

      <div className="mt-5 flex items-baseline justify-between">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#A89F91]">
          Final Total
        </span>
        <span className="font-serif text-3xl text-[#F2EBDD]">
          {formatCurrency(total)}
        </span>
      </div>

      <div className="mt-6 border border-[#C6A15B]/25 bg-[#080808] p-4">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A15B]" />
          <p className="text-xs font-light leading-relaxed text-[#A89F91]">
            Secured by Razorpay in INR. Final payable total is verified by the
            server before payment confirmation.
          </p>
        </div>
      </div>
    </aside>
  );
}
