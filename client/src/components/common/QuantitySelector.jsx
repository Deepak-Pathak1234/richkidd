import { Minus, Plus } from 'lucide-react';

export function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = 10,
  compact = false,
  className = '',
}) {
  const safeValue = Math.max(min, Math.min(max, Number(value) || min));

  const handleDecrement = () => {
    if (safeValue > min) {
      onChange(safeValue - 1);
    }
  };

  const handleIncrement = () => {
    if (safeValue < max) {
      onChange(safeValue + 1);
    }
  };

  return (
    <div
      className={`inline-flex items-center justify-between border border-[#F2EBDD]/20 bg-[#1C1A17] ${
        compact ? 'px-1.5 py-1' : 'px-3 py-2.5'
      } ${className}`}
    >
      <button
        type="button"
        onClick={handleDecrement}
        disabled={safeValue <= min}
        aria-label="Decrease quantity"
        className="p-1.5 text-[#A89F91] transition-colors hover:text-[#F2EBDD] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
      >
        <Minus className="h-3.5 w-3.5" />
      </button>

      <span
        aria-live="polite"
        className={`text-center font-mono text-xs text-[#F2EBDD] ${
          compact ? 'min-w-[28px]' : 'min-w-[36px] text-sm'
        }`}
      >
        {safeValue}
      </span>

      <button
        type="button"
        onClick={handleIncrement}
        disabled={safeValue >= max}
        aria-label="Increase quantity"
        className="p-1.5 text-[#A89F91] transition-colors hover:text-[#F2EBDD] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
