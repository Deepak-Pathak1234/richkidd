import { LuxuryButton } from '../components/common/LuxuryButton';
import { PageTransition } from '../components/common/PageTransition';
import { Seo } from '../components/common/Seo';

export function NotFoundPage() {
  return (
    <PageTransition>
      <Seo
        title="404 Page Not Found | RICHKIDD Perfumes"
        description="The requested RICHKIDD Perfumes page could not be found."
        noIndex
      />
      <div className="mx-auto flex min-h-[75vh] max-w-2xl flex-col items-center justify-center px-6 pt-28 text-center">
        <span className="font-mono text-xs uppercase tracking-[0.28em] text-[#C6A15B]">
          404 · Page Not Found
        </span>
        <h1 className="mt-4 font-serif text-5xl font-light text-[#F2EBDD]">
          Sorry, we could not find this page.
        </h1>
        <p className="mt-4 text-sm font-light text-[#A89F91]">
          Head back to our homepage or browse our four signature Batch 001
          perfumes.
        </p>
        <LuxuryButton to="/" variant="gold" className="mt-8">
          Back to Home
        </LuxuryButton>
      </div>
    </PageTransition>
  );
}
