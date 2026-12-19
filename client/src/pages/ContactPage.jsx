import { Check, Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';
import { PageTransition } from '../components/common/PageTransition';
import { SectionHeading } from '../components/common/SectionHeading';
import { Seo } from '../components/common/Seo';

export function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;
    setSent(true);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <PageTransition>
      <Seo
        title="Contact Us | RICHKIDD Perfumes"
        description="Get in touch with RICHKIDD Perfumes for Batch 001 fragrance support, gifting, or order assistance."
        canonicalPath="/contact"
      />
      <div className="mx-auto max-w-7xl px-6 pt-32 pb-24 lg:px-10 lg:pt-40">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Contact RICHKIDD Perfumes"
          subtitle="Have a question about Batch 001 fragrances, bulk gifting, or order delivery? Write to our team."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="border border-[#F2EBDD]/10 bg-[#1C1A17] p-7">
              <div className="flex items-start gap-4">
                <Mail className="mt-1 h-5 w-5 text-[#C6A15B]" />
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C6A15B]">
                    Email Support
                  </span>
                  <p className="mt-1 text-base text-[#F2EBDD]">hello@richkidd.in</p>
                  <p className="mt-1 text-xs text-[#A89F91]">
                    Replies within 24 hours on working days.
                  </p>
                </div>
              </div>
            </div>

            <div className="border border-[#F2EBDD]/10 bg-[#1C1A17] p-7">
              <div className="flex items-start gap-4">
                <Phone className="mt-1 h-5 w-5 text-[#C6A15B]" />
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C6A15B]">
                    Customer Care
                  </span>
                  <p className="mt-1 text-base text-[#F2EBDD]">Mon – Sat · 10:00 AM – 7:00 PM IST</p>
                  <p className="mt-1 text-xs text-[#A89F91]">
                    Order tracking and gifting support across India.
                  </p>
                </div>
              </div>
            </div>

            <div className="border border-[#F2EBDD]/10 bg-[#1C1A17] p-7">
              <div className="flex items-start gap-4">
                <MapPin className="mt-1 h-5 w-5 text-[#C6A15B]" />
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#C6A15B]">
                    Dispatch Hub
                  </span>
                  <p className="mt-1 text-base text-[#F2EBDD]">Mumbai · Delhi · Bengaluru</p>
                  <p className="mt-1 text-xs text-[#A89F91]">
                    Pan-India safe glass packaging on every 20ml bottle.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="space-y-5 border border-[#C6A15B]/25 bg-[#1C1A17] p-7 sm:p-9"
            >
              <h2 className="font-serif text-2xl font-light text-[#F2EBDD]">
                Send Us a Message
              </h2>

              <div>
                <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-[#A89F91]">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Enter your name"
                  className="w-full border border-[#F2EBDD]/20 bg-[#080808] px-4 py-3 text-sm text-[#F2EBDD] focus:border-[#C6A15B] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-[#A89F91]">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full border border-[#F2EBDD]/20 bg-[#080808] px-4 py-3 text-sm text-[#F2EBDD] focus:border-[#C6A15B] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.2em] text-[#A89F91]">
                  Message *
                </label>
                <textarea
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="How can we help you?"
                  className="w-full border border-[#F2EBDD]/20 bg-[#080808] px-4 py-3 text-sm text-[#F2EBDD] focus:border-[#C6A15B] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 bg-[#C6A15B] px-7 py-3.5 font-mono text-xs uppercase tracking-[0.22em] text-[#080808] transition-colors hover:bg-[#D9B878] cursor-pointer"
              >
                {sent ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Message Sent</span>
                  </>
                ) : (
                  <span>Send Message</span>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
