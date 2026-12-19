import { ArrowUpRight, Heart, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { formatCurrency } from '../../utils/formatters';

export function FragranceCard({ fragrance }) {
  const { addItem } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const defaultVariant = fragrance.variants[0];
  const wishlisted = isInWishlist(fragrance.id);

  return (
    <article className="group relative flex flex-col border border-[#F2EBDD]/10 bg-[#1C1A17] transition-all duration-500 hover:-translate-y-1 hover:border-[#C6A15B]/55">
      <div className="relative aspect-[4/5] overflow-hidden bg-[#0D0C0A] p-8">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(198,161,91,0.16),transparent_70%)] opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

        <Link
          to={`/product/${fragrance.slug}`}
          className="relative z-10 flex h-full w-full items-center justify-center"
        >
          <img
            src={fragrance.cutoutImage}
            alt={`${fragrance.name} — RICHKIDD Perfumes`}
            loading="lazy"
            className="h-full w-full object-contain drop-shadow-[0_22px_36px_rgba(0,0,0,0.9)] transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
        </Link>

        <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="border border-[#C6A15B]/35 bg-[#080808]/85 px-2.5 py-1 font-mono text-[10px] tracking-[0.2em] text-[#C6A15B] backdrop-blur-sm">
              {fragrance.batchNo}
            </span>
            {fragrance.bestSeller && (
              <span className="bg-[#C6A15B] px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-[#080808]">
                Best Seller
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => toggleWishlist(fragrance.id)}
            aria-label={wishlisted ? `Remove ${fragrance.name} from wishlist` : `Add ${fragrance.name} to wishlist`}
            className={`flex h-9 w-9 items-center justify-center border transition-colors cursor-pointer ${
              wishlisted
                ? 'border-[#C6A15B] bg-[#C6A15B] text-[#080808]'
                : 'border-[#F2EBDD]/20 bg-[#080808]/80 text-[#F2EBDD] hover:border-[#C6A15B] hover:text-[#C6A15B]'
            }`}
          >
            <Heart className={`h-4 w-4 ${wishlisted ? 'fill-current' : ''}`} />
          </button>
        </div>

        <Link
          to={`/product/${fragrance.slug}`}
          aria-label={`View ${fragrance.name}`}
          className="absolute bottom-4 right-4 z-20 flex h-9 w-9 items-center justify-center border border-[#F2EBDD]/20 bg-[#080808]/75 text-[#F2EBDD] transition-all duration-300 group-hover:border-[#C6A15B] group-hover:bg-[#C6A15B] group-hover:text-[#080808]"
        >
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-5 border-t border-[#F2EBDD]/10 p-6">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C6A15B]">
            {fragrance.inspiredBy}
          </p>
          <Link to={`/product/${fragrance.slug}`}>
            <h3 className="mt-1.5 font-serif text-2xl sm:text-3xl font-light text-[#F2EBDD] transition-colors group-hover:text-[#C6A15B]">
              {fragrance.name}
            </h3>
          </Link>
          <p className="mt-2 line-clamp-2 text-sm font-light leading-relaxed text-[#A89F91]">
            {fragrance.subtitle}
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-[#F2EBDD]/10 pt-4">
          <div>
            <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#A89F91]">
              {defaultVariant.size} · EDP
            </span>
            <span className="font-serif text-xl text-[#F2EBDD]">
              {formatCurrency(defaultVariant.price)}
            </span>
          </div>

          <button
            type="button"
            onClick={() => addItem(fragrance, defaultVariant, 1)}
            className="inline-flex items-center gap-2 border border-[#C6A15B]/45 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#C6A15B] transition-all duration-300 hover:bg-[#C6A15B] hover:text-[#080808] cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add to Bag</span>
          </button>
        </div>
      </div>
    </article>
  );
}
