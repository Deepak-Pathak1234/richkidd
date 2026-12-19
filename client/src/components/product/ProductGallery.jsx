import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';

export function ProductGallery({ product }) {
  const images = useMemo(() => {
    const list = [];
    if (product?.cutoutImage) {
      list.push({
        id: 'bottle',
        src: product.cutoutImage,
        alt: `${product.name} 20ml bottle`,
        label: 'Bottle View',
        isCutout: true,
      });
    }
    if (product?.image) {
      list.push({
        id: 'poster',
        src: product.image,
        alt: `${product.name} Batch 001 presentation`,
        label: 'Batch 001 Poster',
        isCutout: false,
      });
    }
    return list;
  }, [product]);

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [product?.id]);

  const current = images[activeIndex] || images[0];
  if (!current) return null;

  return (
    <div className="space-y-4">
      <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden border border-[#C6A15B]/30 bg-[#0D0C0A]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(198,161,91,0.18),transparent_70%)]" />

        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className={`relative z-10 flex h-full w-full items-center justify-center ${
              current.isCutout ? 'p-10' : 'p-4'
            }`}
          >
            <img
              src={current.src}
              alt={current.alt}
              className={`h-full w-full object-contain ${
                current.isCutout ? 'drop-shadow-[0_28px_48px_rgba(0,0,0,0.95)]' : ''
              }`}
            />
          </motion.div>
        </AnimatePresence>

        <div className="pointer-events-none absolute top-4 left-4 right-4 z-20 flex items-center justify-between">
          <span className="border border-[#F2EBDD]/15 bg-[#080808]/85 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-[#C6A15B] backdrop-blur-sm">
            {product.code}
          </span>
          <span className="bg-[#080808]/85 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F2EBDD]/85 backdrop-blur-sm">
            {product.batchNo}
          </span>
        </div>
      </div>

      {/* Thumbnail Switcher */}
      {images.length > 1 && (
        <div className="grid grid-cols-2 gap-3">
          {images.map((img, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={img.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`flex items-center gap-3 border p-2.5 text-left transition-colors cursor-pointer ${
                  active
                    ? 'border-[#C6A15B] bg-[#1C1A17]'
                    : 'border-[#F2EBDD]/10 bg-[#11100E] hover:border-[#C6A15B]/45'
                }`}
              >
                <div className="flex h-14 w-12 shrink-0 items-center justify-center bg-[#080808] p-1">
                  <img
                    src={img.src}
                    alt={img.label}
                    className="h-full w-full object-contain"
                  />
                </div>
                <span
                  className={`font-mono text-[10px] uppercase tracking-[0.18em] ${
                    active ? 'text-[#C6A15B]' : 'text-[#A89F91]'
                  }`}
                >
                  {img.label}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
