import { Check } from 'lucide-react';
import { useState } from 'react';

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setJoined(true);
    setEmail('');
  };

  return (
    <section id="newsletter" className="border-t border-[#F2EBDD]/10 bg-[#080808] py-24 lg:py-28">
      <div className="mx-auto max-w-4xl px-6 text-center lg:px-10">
        <div className="border border-[#C6A15B]/25 bg-[#11100E] px-6 py-14 sm:px-12 sm:py-16">
          <span className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#C6A15B]">
            VIP Club
          </span>
          <h2 className="mt-4 font-serif text-3xl sm:text-5xl font-light text-[#F2EBDD]">
            Get Early Access to New Drops
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm sm:text-base font-light leading-relaxed text-[#A89F91]">
            Sign up to get notified first when new batches and exclusive gift
            combos launch, plus special member offers.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-9 flex max-w-md flex-col border border-[#C6A15B]/35 bg-[#080808] sm:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              aria-label="Email address for VIP Club"
              className="w-full bg-transparent px-5 py-4 text-sm text-[#F2EBDD] placeholder:text-[#A89F91]/60 focus:outline-none"
            />
            <button
              type="submit"
              className="shrink-0 bg-[#C6A15B] px-7 py-4 font-mono text-[11px] uppercase tracking-[0.22em] text-[#080808] transition-colors hover:bg-[#D9B878] cursor-pointer"
            >
              {joined ? (
                <span className="inline-flex items-center justify-center gap-2">
                  <Check className="h-3.5 w-3.5" /> Joined
                </span>
              ) : (
                'Join Now'
              )}
            </button>
          </form>

          {joined && (
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-[#C6A15B]">
              Thank you! You are now on the RICHKIDD VIP list.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
