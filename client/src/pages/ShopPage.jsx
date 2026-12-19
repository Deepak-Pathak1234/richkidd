import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageTransition } from '../components/common/PageTransition';
import { SectionHeading } from '../components/common/SectionHeading';
import { Seo } from '../components/common/Seo';
import { ProductFilters } from '../components/shop/ProductFilters';
import { ProductGrid } from '../components/shop/ProductGrid';
import { SearchBar } from '../components/shop/SearchBar';
import { fetchProducts, getProductPrice, isProductAvailable } from '../services/api';

const CATEGORIES = ['All', 'Woody', 'Fresh', 'Floral', 'Vanilla'];

export function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchQuery, setSearchQuery] = useState(() => searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState(() => {
    const param = searchParams.get('family') || 'All';
    return CATEGORIES.includes(param) ? param : 'All';
  });
  const [priceRange, setPriceRange] = useState('all');
  const [availabilityOnly, setAvailabilityOnly] = useState(false);
  const [bestSellersOnly, setBestSellersOnly] = useState(false);
  const [sortBy, setSortBy] = useState('featured');

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchProducts()
      .then((list) => {
        if (active) setProducts(list);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const q = searchParams.get('q');
    const fam = searchParams.get('family');
    if (q !== null) setSearchQuery(q);
    if (fam && CATEGORIES.includes(fam)) setSelectedCategory(fam);
  }, [searchParams]);

  const hasCreationDates = useMemo(
    () => products.some((item) => Boolean(item.createdAt)),
    [products]
  );

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    const next = new URLSearchParams(searchParams);
    if (cat === 'All') next.delete('family');
    else next.set('family', cat);
    setSearchParams(next, { replace: true });
  };

  const handleSearchChange = (q) => {
    setSearchQuery(q);
    const next = new URLSearchParams(searchParams);
    if (!q.trim()) next.delete('q');
    else next.set('q', q);
    setSearchParams(next, { replace: true });
  };

  const handleReset = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setPriceRange('all');
    setAvailabilityOnly(false);
    setBestSellersOnly(false);
    setSortBy('featured');
    setSearchParams({}, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const needle = searchQuery.trim().toLowerCase();

    const matched = products.filter((item) => {
      if (selectedCategory !== 'All' && item.categoryKey !== selectedCategory) {
        return false;
      }

      const price = getProductPrice(item);
      if (priceRange === 'under-500' && price >= 500) return false;
      if (priceRange === '500-plus' && price < 500) return false;

      if (availabilityOnly && !isProductAvailable(item)) return false;
      if (bestSellersOnly && !item.bestSeller) return false;

      if (needle) {
        const notesText = [
          ...(item.notes?.top || []),
          ...(item.notes?.heart || []),
          ...(item.notes?.base || []),
        ]
          .map((n) => `${n.name} ${n.origin}`)
          .join(' ');

        const searchable = [
          item.name,
          item.categoryKey,
          item.family,
          item.inspiredBy,
          item.subtitle,
          item.story,
          notesText,
        ]
          .join(' ')
          .toLowerCase();

        if (!searchable.includes(needle)) return false;
      }

      return true;
    });

    const sorted = [...matched];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => getProductPrice(a) - getProductPrice(b));
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => getProductPrice(b) - getProductPrice(a));
    } else if (sortBy === 'newest' && hasCreationDates) {
      sorted.sort(
        (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
      );
    }

    return sorted;
  }, [
    products,
    searchQuery,
    selectedCategory,
    priceRange,
    availabilityOnly,
    bestSellersOnly,
    sortBy,
    hasCreationDates,
  ]);

  const activeFilterCount =
    (selectedCategory !== 'All' ? 1 : 0) +
    (priceRange !== 'all' ? 1 : 0) +
    (availabilityOnly ? 1 : 0) +
    (bestSellersOnly ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0) +
    (sortBy !== 'featured' ? 1 : 0);

  return (
    <PageTransition>
      <Seo
        title="Shop Batch 001 Perfumes | RICHKIDD Perfumes"
        description="Shop RICHKIDD Batch 001 20ml Eau De Parfum signatures — Alpha, Main Character, Soft Petals, and Badass Diva."
        canonicalPath="/shop"
      />
      <div className="mx-auto max-w-7xl px-6 pt-32 pb-24 lg:px-10 lg:pt-40">
        <div className="flex flex-col justify-between gap-6 border-b border-[#F2EBDD]/10 pb-10 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Shop RICHKIDD · Batch 001"
            title="Shop All Perfumes"
            subtitle="All four signature 20ml Eau De Parfum scents—Alpha, Main Character, Soft Petals, and Badass Diva."
          />

          <div className="w-full lg:w-96">
            <SearchBar value={searchQuery} onChange={handleSearchChange} />
          </div>
        </div>

        <div className="mt-8">
          <ProductFilters
            categories={CATEGORIES}
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
            priceRange={priceRange}
            onPriceRangeChange={setPriceRange}
            availabilityOnly={availabilityOnly}
            onAvailabilityChange={setAvailabilityOnly}
            bestSellersOnly={bestSellersOnly}
            onBestSellersChange={setBestSellersOnly}
            sortBy={sortBy}
            onSortChange={setSortBy}
            hasCreationDates={hasCreationDates}
            onReset={handleReset}
            activeFilterCount={activeFilterCount}
          />
        </div>

        <div className="mt-6 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-[#A89F91]">
          <span>
            Showing {filteredProducts.length} of {products.length} perfumes
          </span>
          <span>Free Pan-India Shipping</span>
        </div>

        <div className="mt-6">
          <ProductGrid
            products={filteredProducts}
            loading={loading}
            onResetFilters={handleReset}
          />
        </div>
      </div>
    </PageTransition>
  );
}
