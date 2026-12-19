import { ShoppingBag, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { isProductAvailable } from '../../services/api';
import { formatCurrency } from '../../utils/formatters';

export function WishlistItem({ product, onRemove, onMoveToCart }) {
  const defaultVariant = product.variants[0];
  const inStock = isProductAvailable(product);

  return (
    <article className="group flex flex-col border border-[#F2EBDD]/10 bg-[#1C1A17] transition-colors duration-300 hover:border-[#C6A15B]/55">
      <div className="relative aspect-[4/5] overflow-hidden bg-[#0D0C0A] p-8">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(198,161,91,0.16),transparent_70%)]" />
        <Link
          to={`/product/${product.slug}`}
          className="relative z-10 flex h-full w-full items-center justify-center"
        >
          <img
            src={product.cutoutImage || product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-contain drop-shadow-[0_22px_36px_rgba(0,0,0,0.92)] transition-transform duration-500 group-hover:scale-105"
          />
        </Link>

        <button
          type="button"
          onClick={() => onRemove(product.id)}
          aria-label={`Remove ${product.name} from wishlist`}
          className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center border border-[#F2EBDD]/20 bg-[#080808]/80 text-[#A89F91] transition-colors hover:border-[#C6A15B] hover:text-[#C6A15B] cursor-pointer"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-4 border-t border-[#F2EBDD]/10 p-6">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#C6A15B]">
              {product.code} · {defaultVariant.size}
            </span>
            <span className="font-serif text-xl text-[#F2EBDD]">
              {formatCurrency(defaultVariant.price)}
            </span>
          </div>
          <Link to={`/product/${product.slug}`}>
            <h3 className="mt-1.5 font-serif text-2xl font-light text-[#F2EBDD] hover:text-[#C6A15B]">
              {product.name}
            </h3>
          </Link>
          <p className="mt-1 text-xs text-[#A89F91]">{product.inspiredBy}</p>
        </div>

        <button
          type="button"
          disabled={!inStock}
          onClick={() => onMoveToCart(product)}
          className="inline-flex w-full items-center justify-center gap-2 bg-[#C6A15B] px-4 py-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#080808] transition-colors hover:bg-[#D9B878] disabled:opacity-40 cursor-pointer"
        >
          <ShoppingBag className="h-3.5 w-3.5" />
          <span>{inStock ? 'Move to Cart' : 'Out of Stock'}</span>
        </button>
      </div>
    </article>
  );
}
