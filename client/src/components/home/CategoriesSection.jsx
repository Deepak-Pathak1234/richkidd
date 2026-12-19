import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FRAGRANCES, FRAGRANCE_CATEGORIES } from '../../data/fragrances';
import { SectionHeading } from '../common/SectionHeading';

export function CategoriesSection() {
  return (
    <section id="categories" className="border-t border-[#F2EBDD]/10 bg-[#080808] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Shop by Scent"
          title="Pick the Vibe That Matches You"
          subtitle="Four signature fragrance styles—whether you love warm spices, crisp freshness, soft flowers, or sweet vanilla."
          className="mb-14"
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FRAGRANCE_CATEGORIES.map((category) => {
            const match = FRAGRANCES.find((f) => f.slug === category.slug);
            const bottleSrc = match?.cutoutImage || category.image;

            return (
              <Link
                key={category.key}
                to={`/collection?family=${encodeURIComponent(category.key)}`}
                className="group relative flex min-h-[380px] flex-col justify-between overflow-hidden border border-[#F2EBDD]/10 bg-[#11100E] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[#C6A15B]/55"
              >
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center_42%,rgba(198,161,91,0.16),transparent_68%)] opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="relative z-10 flex items-center justify-between">
                  <span className="font-mono text-xs tracking-[0.24em] text-[#C6A15B]">
                    {category.code}
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center border border-[#F2EBDD]/20 bg-[#080808]/70 text-[#F2EBDD] transition-colors duration-300 group-hover:border-[#C6A15B] group-hover:bg-[#C6A15B] group-hover:text-[#080808]">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>

                <div className="relative z-10 my-4 flex h-48 items-center justify-center">
                  <img
                    src={bottleSrc}
                    alt={category.title}
                    loading="lazy"
                    className="h-full w-auto object-contain drop-shadow-[0_20px_32px_rgba(0,0,0,0.9)] transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="relative z-10 mt-auto border-t border-[#F2EBDD]/10 pt-4">
                  <h3 className="font-serif text-2xl sm:text-3xl font-light text-[#F2EBDD] transition-colors group-hover:text-[#C6A15B]">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm font-light leading-relaxed text-[#A89F91]">
                    {category.subtitle}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
