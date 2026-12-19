import { ArrowUpRight } from 'lucide-react';
import { BOTTLE_ASSETS } from '../assets/bottles';
import { LuxuryButton } from '../components/common/LuxuryButton';
import { PageTransition } from '../components/common/PageTransition';
import { SectionHeading } from '../components/common/SectionHeading';
import { Seo } from '../components/common/Seo';
import { MAISON_PILLARS } from '../data/fragrances';

const CITIES = [
  {
    city: 'Mumbai',
    detail: '24–48 Hour Express Dispatch',
    note: 'Crafted to handle coastal humidity and warm evenings effortlessly.',
  },
  {
    city: 'Delhi NCR',
    detail: '2–3 Days Delivery',
    note: 'Rich woody and vanilla blends that shine on winter nights and festive events.',
  },
  {
    city: 'Pan-India',
    detail: 'Free Shipping on All Orders',
    note: 'Safe, cushioned packaging so every 20ml glass bottle reaches you intact.',
  },
];

export function MaisonPage() {
  return (
    <PageTransition>
      <Seo
        title="Our Story | RICHKIDD Perfumes"
        description="Discover the story behind RICHKIDD Perfumes — long-lasting 20ml Eau De Parfum signatures crafted for Indian weather."
        canonicalPath="/maison"
      />
      <div className="mx-auto max-w-7xl px-6 pt-32 pb-24 lg:px-10 lg:pt-40">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="About RICHKIDD Perfumes"
              title="Luxury scents made simple, long-lasting, and pocket-ready."
              subtitle="We launched RICHKIDD Perfumes with four signature Batch 001 fragrances inspired by iconic international scents—without the luxury markup."
            />

            <p className="mt-8 max-w-2xl text-base font-light leading-relaxed text-[#A89F91]">
              Most affordable perfumes fade away in an hour. We blend our Batch
              001 collection—Alpha, Main Character, Soft Petals, and Badass Diva—at
              true Eau De Parfum strength in clean 20ml glass bottles so you can
              smell unforgettable all day.
            </p>

            <div className="mt-10">
              <LuxuryButton to="/collection" variant="gold" icon={ArrowUpRight}>
                Shop All 4 Perfumes
              </LuxuryButton>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden border border-[#C6A15B]/30 bg-[#0D0C0A] p-10">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(198,161,91,0.18),transparent_70%)]" />
              <img
                src={BOTTLE_ASSETS['main-character-cutout']}
                alt="RICHKIDD Main Character 20ml Eau De Parfum"
                className="relative z-10 h-full w-auto object-contain drop-shadow-[0_28px_48px_rgba(0,0,0,0.95)]"
              />
            </div>
          </div>
        </div>

        <div className="mt-24 grid gap-6 border-t border-[#F2EBDD]/10 pt-16 md:grid-cols-3">
          {MAISON_PILLARS.map((pillar) => (
            <div
              key={pillar.index}
              className="border border-[#F2EBDD]/10 bg-[#11100E] p-8 transition-colors duration-300 hover:border-[#C6A15B]/45"
            >
              <span className="font-mono text-xs tracking-[0.24em] text-[#C6A15B]">
                {pillar.index}
              </span>
              <h3 className="mt-6 font-serif text-2xl font-light text-[#F2EBDD]">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm font-light leading-relaxed text-[#A89F91]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        <section className="mt-24 border-t border-[#F2EBDD]/10 pt-16">
          <SectionHeading
            eyebrow="Across India"
            title="Fast, Safe Delivery"
            className="mb-12"
          />

          <div className="grid gap-6 md:grid-cols-3">
            {CITIES.map((item) => (
              <div
                key={item.city}
                className="border border-[#F2EBDD]/10 bg-[#11100E] p-8 transition-colors duration-300 hover:border-[#C6A15B]/45"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#C6A15B]">
                  Dispatch
                </span>
                <h3 className="mt-2 font-serif text-3xl font-light text-[#F2EBDD]">
                  {item.city}
                </h3>
                <p className="mt-3 font-mono text-[11px] text-[#F2EBDD]/85">
                  {item.detail}
                </p>
                <p className="mt-5 border-t border-[#F2EBDD]/10 pt-4 text-xs font-light text-[#A89F91]">
                  {item.note}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
