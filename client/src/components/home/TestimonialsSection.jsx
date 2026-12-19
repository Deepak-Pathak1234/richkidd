import { TESTIMONIALS } from '../../data/fragrances';
import { SectionHeading } from '../common/SectionHeading';

export function TestimonialsSection() {
  return (
    <section className="border-t border-[#F2EBDD]/10 bg-[#0D0C0A] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Customer Reviews"
          title="Loved Across India"
          align="center"
          className="mb-16"
        />

        <div className="grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <blockquote
              key={item.id}
              className="flex flex-col justify-between border border-[#F2EBDD]/10 bg-[#11100E] p-8 transition-colors duration-300 hover:border-[#C6A15B]/45"
            >
              <div>
                <span className="font-serif text-4xl leading-none text-[#C6A15B]">
                  “
                </span>
                <p className="mt-3 font-serif text-xl font-light leading-relaxed text-[#F2EBDD]/90 italic">
                  {item.quote}
                </p>
              </div>

              <footer className="mt-8 border-t border-[#F2EBDD]/10 pt-5">
                <p className="font-sans text-sm font-medium text-[#F2EBDD]">
                  {item.author}
                </p>
                <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#A89F91]">
                  {item.role}
                </p>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-[#C6A15B]">
                  Bought · {item.fragrance}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
