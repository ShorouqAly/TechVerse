import Link from 'next/link';
import { PageHero } from '../_shared';

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About TechVerse"
        subtitle="We're on a mission to bring cutting-edge technology to everyone — without compromise."
      />

      <section className="section">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="font-orbitron text-4xl text-primary mb-6">Our Mission</h2>
            <p className="text-muted leading-loose mb-5">
              TechVerse was founded in 2019 with a single goal: make premium electronics accessible and
              trustworthy. We hand-pick every product, test it rigorously, and stand behind it with our
              industry-leading warranty program.
            </p>
            <p className="text-muted leading-loose">
              From flagship smartphones to professional-grade cameras and immersive audio gear — we
              partner directly with manufacturers to bring you the best at fair prices.
            </p>
          </div>
          <div className="rounded-2xl overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600"
              alt="Team at work"
              className="w-full h-96 object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-20 px-8 bg-dark-alt border-y border-primary/10">
        <div className="max-w-4xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {[['50K+', 'Happy Customers'], ['200+', 'Premium Products'], ['99%', 'Satisfaction Rate'], ['24/7', 'Expert Support']].map(([num, label]) => (
            <div key={label}>
              <div className="font-orbitron text-5xl font-black text-primary mb-2">{num}</div>
              <div className="text-muted">{label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="max-w-4xl mx-auto">
          <h2 className="section-title mb-4">Meet the Team</h2>
          <p className="section-subtitle">The humans behind TechVerse</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
            {[
              { name: 'Jordan Lee',  role: 'CEO & Founder',      initials: 'JL' },
              { name: 'Priya Nair', role: 'Head of Product',     initials: 'PN' },
              { name: 'Marcus Chen',role: 'Tech Lead',           initials: 'MC' },
              { name: 'Sofia Reyes',role: 'Customer Success',    initials: 'SR' },
            ].map(m => (
              <div key={m.name} className="text-center">
                <div
                  className="w-24 h-24 rounded-full flex items-center justify-center
                             text-3xl font-bold text-dark mx-auto mb-4"
                  style={{ background: 'linear-gradient(135deg,#00ff88,#00d4ff)' }}
                >
                  {m.initials}
                </div>
                <h3 className="font-orbitron text-base mb-1">{m.name}</h3>
                <p className="text-muted text-sm">{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-8 bg-dark-alt border-t border-primary/10">
        <div className="max-w-3xl mx-auto">
          <h2 className="section-title mb-12">Our Journey</h2>
          <div className="space-y-8">
            {[
              { year: '2019', text: 'TechVerse founded in a small garage in Silicon Valley.' },
              { year: '2020', text: 'Reached 10,000 customers and launched same-day shipping.' },
              { year: '2021', text: 'Expanded to 30 countries and launched the TechVerse Warranty Program.' },
              { year: '2023', text: 'Surpassed 50,000 customers. Launched the TechVerse mobile app.' },
              { year: '2024', text: 'Became an authorized retailer for all major global brands.' },
            ].map(e => (
              <div key={e.year} className="flex gap-6 items-start">
                <div className="font-orbitron text-primary font-bold text-lg w-16 flex-shrink-0 pt-0.5">{e.year}</div>
                <div className="flex-1 card p-5 text-muted">{e.text}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-8 text-center bg-dark-alt">
        <h2 className="font-orbitron text-4xl text-primary mb-4">Ready to Upgrade?</h2>
        <p className="text-muted text-xl mb-8">Browse our full catalog of premium electronics.</p>
        <Link href="/collections/all" className="btn btn-primary">Shop Now</Link>
      </section>
    </>
  );
}
