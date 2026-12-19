import { ArrowUpRight } from 'lucide-react';
import { BOTTLE_ASSETS } from '../../assets/bottles';
import { MAISON_PILLARS } from '../../data/fragrances';
import { LuxuryButton } from '../common/LuxuryButton';
import { SectionHeading } from '../common/SectionHeading';

export function BrandStorySection() {
  return (
    <section id="brand-story" className="border-t border-[#F2EBDD]/10 bg-[#0D0C0A] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden border border-[#C6A15B]/30 bg-[#11100E]">
              <div className="relative flex aspect-[4/5] items-center justify-center bg-[#080808] p-10">
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(198,161,91,0.2),transparent_68%)]" />
                <img
                  src={BOTTLE_ASSETS['alpha-cutout']}
                  alt="RICHKIDD Perfumes Alpha 20ml Eau De Parfum Bottle"
                  loading="lazy"
                  decoding="async"
                  className="relative z-10 h-full w-auto object-contain drop-shadow-[0_30px_50px_rgba(0,0,0,0.95)] transition-transform duration-700 hover:scale-[1.03]"
                />
              </div>
              <div className="border-t border-[#C6A15B]/20 bg-[#11100E] px-6 py-4 flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#C6A15B]">
                  RICHKIDD Perfumes · Batch 001
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#A89F91]">
                  20ML Eau De Parfum
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <SectionHeading
              eyebrow="Our Story"
              title="Four Signature Scents. Zero Compromise."
              subtitle="RICHKIDD Perfumes started with one simple goal—give you international luxury fragrance quality that actually lasts in Indian weather, at an honest price."
            />

            <p className="mt-6 text-sm sm:text-base font-light leading-relaxed text-[#A89F91]">
              Till now, we have launched only four carefully tested Batch 001
              perfumes—Alpha, Main Character, Soft Petals, and Badass Diva. Each
              one comes in a sleek 20ml pocket-friendly glass bottle so you can
              carry your vibe everywhere.
            </p>

            <div className="mt-9 space-y-5 border-t border-[#F2EBDD]/10 pt-8">
              {MAISON_PILLARS.map((pillar) => (
                <div key={pillar.index} className="flex gap-4">
                  <span className="font-mono text-xs tracking-[0.22em] text-[#C6A15B] pt-0.5">
                    {pillar.index}
                  </span>
                  <div>
                    <h3 className="font-serif text-xl font-light text-[#F2EBDD]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm font-light leading-relaxed text-[#A89F91]">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-9">
              <LuxuryButton to="/maison" variant="outline" icon={ArrowUpRight}>
                Read Our Full Story
              </LuxuryButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
