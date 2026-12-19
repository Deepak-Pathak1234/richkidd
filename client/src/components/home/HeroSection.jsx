import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { BOTTLE_ASSETS } from '../../assets/bottles';
import { LuxuryButton } from '../common/LuxuryButton';

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-[#080808] pt-20">
      {/* Full-bleed campaign background */}
      <div className="absolute inset-0">
        <img
          src={BOTTLE_ASSETS['campaign-hero']}
          alt="RICHKIDD obsidian and gold luxury perfume bottle"
          className="h-full w-full object-cover object-center opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/75 to-[#080808]/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-transparent to-[#080808]/70" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20 lg:px-10">
        <div className="max-w-2xl">
          <div className="flex items-center gap-4">
            <span className="h-[1px] w-10 bg-[#C6A15B]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.34em] text-[#C6A15B]">
              Paris · Grasse · Extrait de Parfum
            </span>
          </div>

          <h1 className="mt-7 font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-[5.25rem] font-light leading-[1.03] tracking-[-0.015em] text-[#F2EBDD]">
            Power Distilled in{' '}
            <span className="italic text-[#C6A15B]">Black &amp; Gold.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base sm:text-lg font-light leading-relaxed text-[#F2EBDD]/80">
            Architectural fragrances compounded at 34% pure oil concentration.
            Aged eighteen weeks in charred oak and sealed in weighted smoked
            crystal.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <LuxuryButton to="/collection" variant="gold" icon={ArrowUpRight}>
              Explore Collection
            </LuxuryButton>
            <LuxuryButton href="#brand-story" variant="outline">
              Discover La Maison
            </LuxuryButton>
          </div>
        </div>

        {/* Bottom Specification Bar */}
        <div className="mt-20 flex flex-col justify-between gap-6 border-t border-[#F2EBDD]/15 pt-8 sm:flex-row sm:items-center">
          <div className="grid grid-cols-3 gap-8 sm:gap-14">
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-[0.24em] text-[#A89F91]">
                Concentration
              </span>
              <span className="mt-1 block font-serif text-2xl text-[#F2EBDD]">
                32%–35%
              </span>
            </div>
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-[0.24em] text-[#A89F91]">
                Maceration
              </span>
              <span className="mt-1 block font-serif text-2xl text-[#F2EBDD]">
                18 Weeks
              </span>
            </div>
            <div>
              <span className="block font-mono text-[10px] uppercase tracking-[0.24em] text-[#A89F91]">
                Origin
              </span>
              <span className="mt-1 block font-serif text-2xl text-[#F2EBDD]">
                Grasse, FR
              </span>
            </div>
          </div>

          <a
            href="#featured-collection"
            className="inline-flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.28em] text-[#C6A15B] transition-colors hover:text-[#F2EBDD]"
          >
            <span>Scroll to Explore</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
