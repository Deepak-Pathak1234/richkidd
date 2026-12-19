import { useGsapScroll } from '../../hooks/useGsapScroll';
import { gsap } from '../../utils/gsapConfig';

const ITEMS = [
  'HAUTE PARFUMERIE',
  '34% EXTRAIT DE PARFUM',
  'GRASSE MACERATION',
  'SMOKED FRENCH CRYSTAL',
  'PRIVATE RESERVE BATCHES',
  'OLFACTIVE ARCHITECTURE',
];

export function EditorialMarquee() {
  const containerRef = useGsapScroll(() => {
    gsap.to('.rk-marquee-track', {
      xPercent: -50,
      repeat: -1,
      duration: 28,
      ease: 'none',
    });
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative overflow-hidden border-y border-[#F4EFE6]/10 bg-[#141210] py-4 select-none"
    >
      <div className="rk-marquee-track flex w-max items-center gap-10 whitespace-nowrap">
        {[...ITEMS, ...ITEMS].map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-10">
            <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-[#C6A87C]">
              {label}
            </span>
            <span className="h-1 w-1 rounded-full bg-[#F4EFE6]/30" />
          </div>
        ))}
      </div>
    </div>
  );
}
