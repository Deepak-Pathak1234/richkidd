import { Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatCurrency } from '../../utils/formatters';
import { QuantitySelector } from '../common/QuantitySelector';

export function CartItem({ item, maxQuantity = 10, onQuantityChange, onRemove }) {
  return (
    <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
      <div className="flex items-center gap-5">
        <Link
          to={`/product/${item.slug}`}
          className="flex h-28 w-22 shrink-0 items-center justify-center overflow-hidden border border-[#F2EBDD]/10 bg-[#0D0C0A] p-2"
        >
          <img
            src={item.image}
            alt={item.name}
            className="h-full w-full object-contain"
          />
        </Link>

        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C6A15B]">
            {item.code} · {item.size} · {item.sku}
          </span>
          <Link
            to={`/product/${item.slug}`}
            className="mt-1 block font-serif text-2xl font-light text-[#F2EBDD] transition-colors hover:text-[#C6A15B]"
          >
            {item.name}
          </Link>
          <p className="mt-1 text-xs text-[#A89F91]">
            {item.concentration} · {formatCurrency(item.price)} each
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-5 sm:justify-end">
        <QuantitySelector
          value={item.quantity}
          max={maxQuantity}
          onChange={(nextQty) => onQuantityChange(item.sku, nextQty)}
          compact
        />

        <span className="min-w-[84px] text-right font-serif text-xl text-[#F2EBDD]">
          {formatCurrency(item.price * item.quantity)}
        </span>

        <button
          type="button"
          onClick={() => onRemove(item.sku)}
          aria-label={`Remove ${item.name} from cart`}
          className="p-1.5 text-[#A89F91] transition-colors hover:text-[#C6A15B] cursor-pointer"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
