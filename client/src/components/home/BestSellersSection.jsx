import { ArrowUpRight } from 'lucide-react';
import { FRAGRANCES } from '../../data/fragrances';
import { LuxuryButton } from '../common/LuxuryButton';
import { SectionHeading } from '../common/SectionHeading';
import { FragranceCard } from '../fragrance/FragranceCard';

export function BestSellersSection() {
  const bestSellers = FRAGRANCES.filter((item) => item.bestSeller);

  return (
    <section id="best-sellers" className="border-t border-[#F2EBDD]/10 bg-[#0D0C0A] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Most Loved"
            title="Customer Favourites"
            subtitle="Our top-ordered Batch 001 bottles loved across India for all-day performance."
          />
          <LuxuryButton to="/collection" variant="outline" icon={ArrowUpRight}>
            View All 4 Perfumes
          </LuxuryButton>
        </div>

        <div className="grid gap-7 md:grid-cols-3">
          {bestSellers.map((fragrance) => (
            <FragranceCard key={fragrance.id} fragrance={fragrance} />
          ))}
        </div>
      </div>
    </section>
  );
}
