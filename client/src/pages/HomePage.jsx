import { PageTransition } from '../components/common/PageTransition';
import { Seo } from '../components/common/Seo';
import { BestSellersSection } from '../components/home/BestSellersSection';
import { BrandStorySection } from '../components/home/BrandStorySection';
import { CampaignSection } from '../components/home/CampaignSection';
import { CategoriesSection } from '../components/home/CategoriesSection';
import { HeroToCollectionShowcase } from '../components/home/HeroToCollectionShowcase';
import { NewsletterSection } from '../components/home/NewsletterSection';
import { TestimonialsSection } from '../components/home/TestimonialsSection';

const HOME_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'RICHKIDD Perfumes',
  description:
    "Discover RICHKIDD luxury fragrances. More than a fragrance. It's your signature.",
  url: typeof window !== 'undefined' ? window.location.origin : 'https://richkidd.in',
};

export function HomePage() {
  return (
    <PageTransition>
      <Seo
        title="RICHKIDD | Luxury Fragrances & Signature Perfumes"
        description="Discover RICHKIDD luxury fragrances. More than a fragrance. It's your signature."
        canonicalPath="/"
        jsonLd={HOME_JSON_LD}
      />
      <div className="luxury-grain bg-[#080808]">
        {/* Sections 2 & 3: Unified Pinned Hero Bottle Storytelling -> Featured Collection Grid */}
        <HeroToCollectionShowcase />

        {/* Section 4: Brand Story */}
        <BrandStorySection />

        {/* Section 5: Fragrance Categories */}
        <CategoriesSection />

        {/* Section 6: Best Sellers */}
        <BestSellersSection />

        {/* Section 7: Luxury Brand Campaign */}
        <CampaignSection />

        {/* Section 8: Customer Testimonials */}
        <TestimonialsSection />

        {/* Section 9: Newsletter */}
        <NewsletterSection />
      </div>
    </PageTransition>
  );
}
