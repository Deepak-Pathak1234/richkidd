import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageTransition } from '../components/common/PageTransition';
import { SectionHeading } from '../components/common/SectionHeading';
import { Seo } from '../components/common/Seo';
import { FragranceCard } from '../components/fragrance/FragranceCard';
import { FRAGRANCES } from '../data/fragrances';

const FAMILIES = ['All', 'Woody', 'Fresh', 'Floral', 'Vanilla'];

export function CollectionPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('family') || 'All';
  const [selectedFamily, setSelectedFamily] = useState(
    FAMILIES.includes(initialCategory) ? initialCategory : 'All'
  );

  useEffect(() => {
    const param = searchParams.get('family');
    if (param && FAMILIES.includes(param)) {
      setSelectedFamily(param);
    }
  }, [searchParams]);

  const handleSelect = (family) => {
    setSelectedFamily(family);
    if (family === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ family });
    }
  };

  const filteredFragrances = useMemo(() => {
    if (selectedFamily === 'All') return FRAGRANCES;
    return FRAGRANCES.filter(
      (item) => item.categoryKey.toLowerCase() === selectedFamily.toLowerCase()
    );
  }, [selectedFamily]);

  return (
    <PageTransition>
      <Seo
        title="Batch 001 Collection | RICHKIDD Perfumes"
        description="Explore all four RICHKIDD Batch 001 20ml Eau De Parfum fragrances — Alpha, Main Character, Soft Petals, and Badass Diva."
        canonicalPath="/collection"
      />
      <div className="mx-auto max-w-7xl px-6 pt-32 pb-24 lg:px-10 lg:pt-40">
        <div className="flex flex-col justify-between gap-8 border-b border-[#F2EBDD]/10 pb-12 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Batch 001 · All 4 Perfumes"
            title="The RICHKIDD Collection"
            subtitle="Choose from our four 20ml Eau De Parfum signatures—Alpha, Main Character, Soft Petals, and Badass Diva."
          />

          <div className="flex flex-wrap gap-2">
            {FAMILIES.map((family) => {
              const active = selectedFamily === family;
              return (
                <button
                  key={family}
                  type="button"
                  onClick={() => handleSelect(family)}
                  className={`border px-4 py-2 font-mono text-[10px] uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                    active
                      ? 'border-[#C6A15B] bg-[#C6A15B] text-[#080808]'
                      : 'border-[#F2EBDD]/15 text-[#A89F91] hover:border-[#C6A15B]/50 hover:text-[#F2EBDD]'
                  }`}
                >
                  {family}
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          layout
          className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredFragrances.map((fragrance) => (
              <FragranceCard key={fragrance.id} fragrance={fragrance} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </PageTransition>
  );
}
