import { ArrowUpRight } from 'lucide-react';
import { BOTTLE_ASSETS } from '../../assets/bottles';
import { LuxuryButton } from '../common/LuxuryButton';

export function CampaignSection() {
  return (
    <section className="relative overflow-hidden border-t border-[#C6A15B]/20 bg-[#080808] py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="relative overflow-hidden border border-[#C6A15B]/30 bg-[#11100E]">
          <div className="grid lg:grid-cols-12">
            <div className="relative flex min-h-[380px] items-center justify-center gap-6 bg-[#080808] px-6 py-12 lg:col-span-7">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(198,161,91,0.18),transparent_70%)]" />
              <img
                src={BOTTLE_ASSETS['soft-petals-cutout']}
                alt="RICHKIDD Soft Petals 20ml bottle"
                loading="lazy"
                className="relative z-10 h-64 sm:h-80 w-auto object-contain drop-shadow-[0_24px_40px_rgba(0,0,0,0.95)] -rotate-3 transition-transform duration-500 hover:scale-105"
              />
              <img
                src={BOTTLE_ASSETS['badass-diva-cutout']}
                alt="RICHKIDD Badass Diva 20ml bottle"
                loading="lazy"
                className="relative z-10 h-64 sm:h-80 w-auto object-contain drop-shadow-[0_24px_40px_rgba(0,0,0,0.95)] rotate-3 transition-transform duration-500 hover:scale-105"
              />
            </div>

            <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-5 lg:p-14">
              <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#C6A15B]">
                Launch Drop · Batch 001
              </span>
              <h2 className="mt-4 font-serif text-4xl sm:text-5xl font-light leading-[1.08] text-[#F2EBDD]">
                Made to <span className="italic text-[#C6A15B]">Stand Out.</span>
              </h2>
              <p className="mt-5 text-sm sm:text-base font-light leading-relaxed text-[#A89F91]">
                Whether you want the soft floral charm of Soft Petals, the crisp
                confidence of Main Character, or the bold evening glow of Alpha
                and Badass Diva—every bottle is built to turn heads.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-6 border-y border-[#F2EBDD]/10 py-5">
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#A89F91]">
                    Bottle Size
                  </span>
                  <span className="mt-1 block text-sm text-[#F2EBDD]">
                    20ML Travel Glass
                  </span>
                </div>
                <div>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#A89F91]">
                    Strength
                  </span>
                  <span className="mt-1 block text-sm text-[#F2EBDD]">
                    Eau De Parfum
                  </span>
                </div>
              </div>

              <div className="mt-8">
                <LuxuryButton
                  to="/collection/badass-diva"
                  variant="gold"
                  icon={ArrowUpRight}
                >
                  Explore Badass Diva
                </LuxuryButton>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
