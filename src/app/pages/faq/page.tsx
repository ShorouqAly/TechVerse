'use client';
import { useState } from 'react';
import { PageHero } from '../_shared';

const FAQS = [
  { q: 'How long does shipping take?',
    a: 'Standard shipping takes 3–5 business days. Overnight shipping is available for orders placed before 2 pm EST. All orders over $50 qualify for free standard shipping.' },
  { q: 'What is your return policy?',
    a: 'We offer a 30-day hassle-free return policy on all products. Items must be in original condition with all accessories and packaging. Initiate a return from your account dashboard.' },
  { q: 'Do your products come with a warranty?',
    a: 'Yes! Every product includes a minimum 1-year manufacturer warranty. Many items include our extended 2-year TechVerse Warranty at no extra cost.' },
  { q: 'Is my payment information secure?',
    a: 'Absolutely. We use 256-bit SSL encryption and are PCI DSS compliant. We never store your full card details.' },
  { q: 'Can I cancel or modify my order?',
    a: 'Orders can be modified or cancelled within 2 hours of placement. Contact our 24/7 support team immediately if you need changes.' },
  { q: 'Do you ship internationally?',
    a: 'Yes, we ship to 50+ countries. International shipping rates and times vary. Duties and taxes may apply depending on your country.' },
  { q: 'What if my product arrives damaged?',
    a: 'Photograph the damage and contact us within 48 hours of delivery. We\'ll arrange a free replacement or full refund — no return shipping required.' },
  { q: 'How do I track my order?',
    a: 'You\'ll receive a tracking number via email once your order ships. You can also view real-time tracking from your account dashboard.' },
];

export default function FAQPage() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <>
      <PageHero title="FAQ" subtitle="Everything you need to know about TechVerse." />

      <section className="section">
        <div className="max-w-3xl mx-auto space-y-3">
          {FAQS.map((faq, i) => (
            <div
              key={i}
              className={`card overflow-hidden transition-all duration-300 ${open === i ? 'border-primary' : ''}`}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex justify-between items-center gap-4 px-8 py-6
                           bg-none border-none text-text text-left cursor-pointer
                           font-exo text-lg font-semibold"
              >
                <span>{faq.q}</span>
                <span className="text-primary text-2xl flex-shrink-0 transition-transform duration-300"
                  style={{ transform: open === i ? 'rotate(45deg)' : 'none' }}>
                  +
                </span>
              </button>
              {open === i && (
                <div className="px-8 pb-6 text-muted leading-loose">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
