import { SearchX } from 'lucide-react';
import { ProductCard } from './ProductCard';

export function ProductGrid({ products, loading = false, onResetFilters }) {
  if (loading) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[1, 2, 3, 4].map((slot) => (
          <div
            key={slot}
            className="animate-pulse border border-[#F2EBDD]/10 bg-[#1C1A17]"
          >
            <div className="aspect-[4/5] bg-[#0D0C0A]" />
            <div className="space-y-3 p-6">
              <div className="h-3 w-1/2 bg-[#F2EBDD]/10" />
              <div className="h-6 w-3/4 bg-[#F2EBDD]/15" />
              <div className="h-10 w-full bg-[#F2EBDD]/10" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center border border-[#F2EBDD]/10 bg-[#1C1A17] px-6 py-16 text-center">
        <SearchX className="h-10 w-10 stroke-[1.2] text-[#C6A15B]/70" />
        <h3 className="mt-4 font-serif text-3xl font-light text-[#F2EBDD]">
          No perfumes matched your filters.
        </h3>
        <p className="mt-2 max-w-md text-sm font-light text-[#A89F91]">
          Try clearing your search or resetting the category and price filters
          to view all 4 Batch 001 perfumes.
        </p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-6 border border-[#C6A15B] px-6 py-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#C6A15B] transition-colors hover:bg-[#C6A15B] hover:text-[#080808] cursor-pointer"
          >
            Show All 4 Perfumes
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
