import { Search, X } from 'lucide-react';

export function SearchBar({
  value,
  onChange,
  placeholder = 'Search by perfume name, scent family, or notes...',
  className = '',
}) {
  return (
    <div
      className={`relative flex items-center border border-[#C6A15B]/35 bg-[#1C1A17] transition-colors focus-within:border-[#C6A15B] ${className}`}
    >
      <Search className="ml-4 h-4 w-4 shrink-0 text-[#C6A15B]" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label="Search perfumes"
        className="w-full bg-transparent px-3.5 py-3 text-sm text-[#F2EBDD] placeholder:text-[#A89F91]/65 focus:outline-none"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="mr-3 p-1 text-[#A89F91] transition-colors hover:text-[#F2EBDD] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
