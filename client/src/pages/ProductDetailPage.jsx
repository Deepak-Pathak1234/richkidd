import { ArrowLeft, Check, Heart, ShoppingBag } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { LuxuryButton } from '../components/common/LuxuryButton';
import { PageTransition } from '../components/common/PageTransition';
import { QuantitySelector } from '../components/common/QuantitySelector';
import { Seo } from '../components/common/Seo';
import { OlfactivePyramid } from '../components/fragrance/OlfactivePyramid';
import { ProductGallery } from '../components/product/ProductGallery';
import { ProductCard } from '../components/shop/ProductCard';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import {
  fetchProductByIdOrSlug,
  fetchProducts,
  isProductAvailable,
} from '../services/api';
import { formatBatchTimestamp, formatCurrency } from '../utils/formatters';

export function ProductDetailPage() {
  const { id, slug } = useParams();
  const lookup = id || slug;

  const { addItem, maxQuantity } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();

  const [product, setProduct] = useState(null);
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setSelectedVariantIdx(0);
    setQuantity(1);
    setAddedFeedback(false);

    Promise.all([fetchProductByIdOrSlug(lookup), fetchProducts()])
      .then(([item, list]) => {
        if (!active) return;
        setProduct(item);
        setAllProducts(list);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [lookup]);

  if (loading) {
    return (
      <PageTransition>
        <div className="mx-auto max-w-7xl px-6 pt-32 pb-24 lg:px-10 lg:pt-40">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="aspect-[4/5] animate-pulse bg-[#1C1A17] lg:col-span-5" />
            <div className="space-y-5 lg:col-span-7">
              <div className="h-4 w-1/3 animate-pulse bg-[#1C1A17]" />
              <div className="h-12 w-2/3 animate-pulse bg-[#1C1A17]" />
              <div className="h-28 w-full animate-pulse bg-[#1C1A17]" />
            </div>
          </div>
        </div>
      </PageTransition>
    );
  }

  if (!product) {
    return (
      <PageTransition>
        <div className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-6 pt-28 text-center">
          <span className="font-mono text-xs uppercase tracking-[0.26em] text-[#C6A15B]">
            Perfume Not Found
          </span>
          <h1 className="mt-4 font-serif text-4xl font-light text-[#F2EBDD]">
            We could not find this perfume.
          </h1>
          <LuxuryButton to="/shop" variant="outline" className="mt-8">
            Back to Shop
          </LuxuryButton>
        </div>
      </PageTransition>
    );
  }

  const activeVariant = product.variants[selectedVariantIdx];
  const inStock = isProductAvailable(product);
  const stockCap =
    typeof product.stock === 'number'
      ? Math.min(maxQuantity, product.stock)
      : maxQuantity;
  const wishlisted = isInWishlist(product.slug || product.id);

  const relatedProducts = allProducts
    .filter((item) => item.slug !== product.slug)
    .sort((a, b) => {
      const aMatch = a.family?.includes(product.categoryKey) ? 1 : 0;
      const bMatch = b.family?.includes(product.categoryKey) ? 1 : 0;
      return bMatch - aMatch;
    });

  const handleAdd = async () => {
    if (!inStock) return;
    await addItem(product, activeVariant, quantity);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.poeticExcerpt || product.story || product.subtitle,
    sku: activeVariant?.sku || product.code,
    brand: {
      '@type': 'Brand',
      name: 'RICHKIDD Perfumes',
    },
    offers: {
      '@type': 'Offer',
      priceCurrency: 'INR',
      price: activeVariant?.price ?? product.basePrice,
      availability: inStock
        ? 'https://schema.org/InStock'
        : 'https://schema.org/OutOfStock',
    },
  };

  return (
    <PageTransition>
      <Seo
        title={`${product.name} (${activeVariant?.size || '20 ML'}) | RICHKIDD Perfumes`}
        description={product.poeticExcerpt || product.subtitle}
        canonicalPath={`/product/${product.slug}`}
        type="product"
        jsonLd={productJsonLd}
      />
      <div className="mx-auto max-w-7xl px-6 pt-28 pb-24 lg:px-10 lg:pt-36">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#A89F91] transition-colors hover:text-[#C6A15B]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Shop</span>
        </Link>

        <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <ProductGallery product={product} />
              <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#A89F91]">
                {formatBatchTimestamp(product.batchNo)}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#C6A15B]">
                {product.concentration} · {product.inspiredBy}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] ${
                  inStock
                    ? 'border-[#C6A15B]/35 bg-[#1C1A17] text-[#F2EBDD]'
                    : 'border-red-400/40 bg-[#1C1A17] text-red-300'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    inStock ? 'bg-emerald-400' : 'bg-red-400'
                  }`}
                />
                {inStock
                  ? typeof product.stock === 'number'
                    ? `In Stock · ${product.stock} left`
                    : 'In Stock · Ready to Ship'
                  : 'Out of Stock'}
              </span>
            </div>

            <h1 className="mt-3 font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#F2EBDD]">
              {product.name}
            </h1>
            <p className="mt-2 font-serif text-xl italic text-[#C6A15B]/90">
              {product.subtitle}
            </p>

            <div className="mt-5 flex items-baseline gap-3">
              <span className="font-serif text-3xl text-[#F2EBDD]">
                {formatCurrency(activeVariant.price)}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A89F91]">
                Inclusive of all taxes · Free delivery
              </span>
            </div>

            <p className="mt-6 text-base font-light leading-relaxed text-[#F2EBDD]/85">
              {product.poeticExcerpt}
            </p>
            <p className="mt-4 text-sm font-light leading-relaxed text-[#A89F91]">
              {product.story}
            </p>

            <div className="mt-10 border-t border-[#F2EBDD]/10 pt-8">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#A89F91]">
                  Available Size
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C6A15B]">
                  SKU · {activeVariant.sku}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {product.variants.map((variant, idx) => {
                  const selected = idx === selectedVariantIdx;
                  return (
                    <button
                      key={variant.sku}
                      type="button"
                      onClick={() => setSelectedVariantIdx(idx)}
                      className={`flex items-center justify-between border px-5 py-4 transition-colors cursor-pointer ${
                        selected
                          ? 'border-[#C6A15B] bg-[#C6A15B]/10 text-[#F2EBDD]'
                          : 'border-[#F2EBDD]/15 bg-[#1C1A17] text-[#A89F91] hover:border-[#C6A15B]/45'
                      }`}
                    >
                      <span className="font-mono text-xs tracking-[0.2em]">
                        {variant.size} · EDP
                      </span>
                      <span className="font-serif text-xl text-[#F2EBDD]">
                        {formatCurrency(variant.price)}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <QuantitySelector
                  value={quantity}
                  max={Math.max(1, stockCap)}
                  onChange={setQuantity}
                  className="sm:w-36"
                />

                <button
                  type="button"
                  disabled={!inStock}
                  onClick={handleAdd}
                  className="flex flex-1 items-center justify-center gap-3 bg-[#C6A15B] px-6 py-4 font-mono text-xs uppercase tracking-[0.22em] text-[#080808] transition-colors hover:bg-[#D9B878] disabled:opacity-40 cursor-pointer"
                >
                  {addedFeedback ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Added to Cart</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="h-4 w-4" />
                      <span>
                        Add to Cart · {formatCurrency(activeVariant.price * quantity)}
                      </span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.slug || product.id)}
                  aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                  className={`inline-flex items-center justify-center gap-2 border px-5 py-4 font-mono text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                    wishlisted
                      ? 'border-[#C6A15B] bg-[#C6A15B]/15 text-[#C6A15B]'
                      : 'border-[#F2EBDD]/20 bg-[#1C1A17] text-[#F2EBDD] hover:border-[#C6A15B] hover:text-[#C6A15B]'
                  }`}
                >
                  <Heart className={`h-4 w-4 ${wishlisted ? 'fill-current' : ''}`} />
                  <span className="sm:hidden lg:inline">
                    {wishlisted ? 'Wishlisted' : 'Wishlist'}
                  </span>
                </button>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-6 border-y border-[#F2EBDD]/10 py-6 sm:grid-cols-4">
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#A89F91]">
                  Type
                </span>
                <span className="mt-1 block text-sm text-[#F2EBDD]">
                  Eau De Parfum
                </span>
              </div>
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#A89F91]">
                  Feel
                </span>
                <span className="mt-1 block text-sm text-[#F2EBDD]">
                  {product.sillage}
                </span>
              </div>
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#A89F91]">
                  Lasting
                </span>
                <span className="mt-1 block text-sm text-[#F2EBDD]">
                  {product.longevity}
                </span>
              </div>
              <div>
                <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#A89F91]">
                  Best For
                </span>
                <span className="mt-1 block text-sm text-[#F2EBDD]">
                  {product.season}
                </span>
              </div>
            </div>

            <div className="mt-10">
              <OlfactivePyramid notes={product.notes} />
            </div>
          </div>
        </div>

        <section className="mt-24 border-t border-[#F2EBDD]/10 pt-16">
          <div className="mb-10 flex items-center justify-between">
            <h2 className="font-serif text-3xl font-light text-[#F2EBDD]">
              More from Batch 001
            </h2>
            <Link
              to="/shop"
              className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C6A15B] hover:underline"
            >
              Shop All 4
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
