import { Eye, Heart, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { isProductAvailable } from '../../services/api';
import { formatCurrency } from '../../utils/formatters';

export function ProductCard({ product }) {
  const { addItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const defaultVariant = product.variants[0];
  const inStock = isProductAvailable(product);
  const wishlisted = isInWishlist(product.id);

  return (
    <article className="group relative flex flex-col border border-[#F2EBDD]/10 bg-[#1C1A17] transition-all duration-500 hover:-translate-y-1 hover:border-[#C6A15B]/55">
      {/* Bottle Image Frame */}
      <div className="relative aspect-[4/5] overflow-hidden bg-[#0D0C0A] p-8">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(198,161,91,0.16),transparent_70%)] opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

        <Link
          to={`/product/${product.slug}`}
          className="relative z-10 flex h-full w-full items-center justify-center"
        >
          <img
            src={product.cutoutImage || product.image}
            alt={`${product.name} — RICHKIDD Perfumes`}
            loading="lazy"
            className="h-full w-full object-contain drop-shadow-[0_22px_36px_rgba(0,0,0,0.92)] transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />
        </Link>

        {/* Top Badges & Wishlist Toggle */}
        <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="border border-[#C6A15B]/35 bg-[#080808]/85 px-2.5 py-1 font-mono text-[10px] tracking-[0.18em] text-[#C6A15B] backdrop-blur-sm">
              {product.batchNo}
            </span>
            {product.bestSeller && (
              <span className="bg-[#C6A15B] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-[#080808]">
                Best Seller
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
            className={`flex h-9 w-9 items-center justify-center border transition-all duration-300 cursor-pointer ${
              wishlisted
                ? 'border-[#C6A15B] bg-[#C6A15B] text-[#080808]'
                : 'border-[#F2EBDD]/20 bg-[#080808]/80 text-[#F2EBDD] hover:border-[#C6A15B] hover:text-[#C6A15B]'
            }`}
          >
            <Heart className={`h-4 w-4 ${wishlisted ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Stock Status Badge */}
        <div className="absolute bottom-4 left-4 z-20">
          <span
            className={`inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] backdrop-blur-sm ${
              inStock
                ? 'border-[#C6A15B]/30 bg-[#080808]/80 text-[#F2EBDD]/90'
                : 'border-red-400/40 bg-[#080808]/85 text-red-300'
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                inStock ? 'bg-emerald-400' : 'bg-red-400'
              }`}
            />
            {inStock ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>
      </div>

      {/* Product Copy & Actions */}
      <div className="flex flex-1 flex-col justify-between gap-4 border-t border-[#F2EBDD]/10 p-6">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C6A15B]">
              {product.categoryKey} · {defaultVariant.size}
            </span>
            <span className="font-serif text-xl text-[#F2EBDD]">
              {formatCurrency(defaultVariant.price)}
            </span>
          </div>

          <Link to={`/product/${product.slug}`}>
            <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-light text-[#F2EBDD] transition-colors group-hover:text-[#C6A15B]">
              {product.name}
            </h3>
          </Link>

          <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#A89F91]">
            {product.inspiredBy}
          </p>

          <p className="mt-2.5 line-clamp-2 text-xs sm:text-sm font-light leading-relaxed text-[#F2EBDD]/75">
            {product.poeticExcerpt}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5 border-t border-[#F2EBDD]/10 pt-4">
          <Link
            to={`/product/${product.slug}`}
            className="inline-flex items-center justify-center gap-1.5 border border-[#F2EBDD]/20 px-3 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#F2EBDD] transition-colors hover:border-[#C6A15B] hover:text-[#C6A15B]"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>View Details</span>
          </Link>

          <button
            type="button"
            disabled={!inStock}
            onClick={() => addItem(product, defaultVariant, 1)}
            className="inline-flex items-center justify-center gap-1.5 border border-[#C6A15B] bg-[#C6A15B] px-3 py-2.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#080808] transition-colors hover:bg-[#D9B878] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add to Cart</span>
          </button>
        </div>
      </div>
    </article>
  );
}
