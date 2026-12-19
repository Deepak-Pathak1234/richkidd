import { ArrowUpRight, Heart } from 'lucide-react';
import { LuxuryButton } from '../components/common/LuxuryButton';
import { PageTransition } from '../components/common/PageTransition';
import { SectionHeading } from '../components/common/SectionHeading';
import { Seo } from '../components/common/Seo';
import { WishlistItem } from '../components/wishlist/WishlistItem';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';

export function WishlistPage() {
  const {
    wishlistProducts,
    loading,
    removeFromWishlist,
    clearWishlist,
  } = useWishlist();
  const { addItem } = useCart();

  const handleMoveToCart = async (product) => {
    const defaultVariant = product.variants[0];
    await addItem(product, defaultVariant, 1);
    await removeFromWishlist(product.slug || product.id);
  };

  return (
    <PageTransition>
      <Seo
        title="Your Wishlist | RICHKIDD Perfumes"
        description="Your saved RICHKIDD Perfumes Batch 001 fragrances."
        canonicalPath="/wishlist"
        noIndex
      />
      <div className="mx-auto max-w-7xl px-6 pt-32 pb-24 lg:px-10 lg:pt-40">
        <div className="flex flex-col justify-between gap-6 border-b border-[#F2EBDD]/10 pb-10 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Saved Collection"
            title="Your Wishlist"
            subtitle="Keep your favourite RICHKIDD Batch 001 bottles saved and move them straight to your cart whenever you are ready."
          />

          {wishlistProducts.length > 0 && (
            <button
              type="button"
              onClick={clearWishlist}
              className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A89F91] transition-colors hover:text-[#C6A15B] cursor-pointer"
            >
              Clear Wishlist
            </button>
          )}
        </div>

        {loading ? (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2].map((s) => (
              <div key={s} className="h-96 animate-pulse bg-[#1C1A17]" />
            ))}
          </div>
        ) : wishlistProducts.length === 0 ? (
          <div className="mt-14 flex flex-col items-center border border-[#F2EBDD]/10 bg-[#1C1A17] px-6 py-16 text-center">
            <div className="flex h-16 w-16 items-center justify-center border border-[#C6A15B]/30 bg-[#080808]">
              <Heart className="h-7 w-7 stroke-[1.3] text-[#C6A15B]" />
            </div>
            <h2 className="mt-6 font-serif text-3xl font-light text-[#F2EBDD]">
              Your wishlist is empty.
            </h2>
            <p className="mt-3 max-w-md text-sm font-light text-[#A89F91]">
              Tap the heart icon on Alpha, Main Character, Soft Petals, or Badass
              Diva to save your favourites here.
            </p>
            <LuxuryButton
              to="/shop"
              variant="gold"
              icon={ArrowUpRight}
              className="mt-8"
            >
              Browse Shop
            </LuxuryButton>
          </div>
        ) : (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {wishlistProducts.map((product) => (
              <WishlistItem
                key={product.id}
                product={product}
                onRemove={(id) => removeFromWishlist(product.slug || id)}
                onMoveToCart={handleMoveToCart}
              />
            ))}
          </div>
        )}
      </div>
    </PageTransition>
  );
}
