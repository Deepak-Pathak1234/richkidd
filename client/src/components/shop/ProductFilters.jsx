import { RotateCcw, SlidersHorizontal } from 'lucide-react';

export function ProductFilters({
  categories,
  selectedCategory,
  onCategoryChange,
  priceRange,
  onPriceRangeChange,
  availabilityOnly,
  onAvailabilityChange,
  bestSellersOnly,
  onBestSellersChange,
  sortBy,
  onSortChange,
  hasCreationDates,
  onReset,
  activeFilterCount,
}) {
  const priceOptions = [
    { key: 'all', label: 'All Prices' },
    { key: 'under-500', label: 'Under ₹500' },
    { key: '500-plus', label: '₹500 & Above' },
  ];

  return (
    <div className="space-y-5 border border-[#F2EBDD]/10 bg-[#1C1A17] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F2EBDD]/10 pb-4">
        <div className="flex items-center gap-2.5">
          <SlidersHorizontal className="h-4 w-4 text-[#C6A15B]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#F2EBDD]">
            Filter &amp; Sort
          </span>
          {activeFilterCount > 0 && (
            <span className="bg-[#C6A15B] px-2 py-0.5 font-mono text-[10px] text-[#080808]">
              {activeFilterCount}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="sr-only" htmlFor="shop-sort-select">
            Sort perfumes
          </label>
          <select
            id="shop-sort-select"
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="border border-[#C6A15B]/35 bg-[#080808] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#F2EBDD] focus:border-[#C6A15B] focus:outline-none cursor-pointer"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            {hasCreationDates && <option value="newest">Sort: Newest</option>}
          </select>

          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 border border-[#F2EBDD]/15 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#A89F91] transition-colors hover:border-[#C6A15B] hover:text-[#C6A15B] cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
        {/* Category pills */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#A89F91]">
            Category:
          </span>
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onCategoryChange(cat)}
                className={`border px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'border-[#C6A15B] bg-[#C6A15B] text-[#080808]'
                    : 'border-[#F2EBDD]/15 bg-[#080808]/60 text-[#A89F91] hover:border-[#C6A15B]/50 hover:text-[#F2EBDD]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Price range */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.2em] text-[#A89F91]">
            Price:
          </span>
          {priceOptions.map((opt) => {
            const active = priceRange === opt.key;
            return (
              <button
                key={opt.key}
                type="button"
                onClick={() => onPriceRangeChange(opt.key)}
                className={`border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'border-[#C6A15B] bg-[#C6A15B]/15 text-[#C6A15B]'
                    : 'border-[#F2EBDD]/15 text-[#A89F91] hover:border-[#C6A15B]/45 hover:text-[#F2EBDD]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {/* Toggles */}
        <div className="flex flex-wrap items-center gap-4">
          <label className="inline-flex items-center gap-2 text-xs text-[#F2EBDD]/85 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={availabilityOnly}
              onChange={(e) => onAvailabilityChange(e.target.checked)}
              className="h-3.5 w-3.5 accent-[#C6A15B]"
            />
            <span className="font-mono text-[10px] uppercase tracking-[0.16em]">
              In Stock Only
            </span>
          </label>

          <label className="inline-flex items-center gap-2 text-xs text-[#F2EBDD]/85 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={bestSellersOnly}
              onChange={(e) => onBestSellersChange(e.target.checked)}
              className="h-3.5 w-3.5 accent-[#C6A15B]"
            />
            <span className="font-mono text-[10px] uppercase tracking-[0.16em]">
              Best Sellers
            </span>
          </label>
        </div>
      </div>
    </div>
  );
}
