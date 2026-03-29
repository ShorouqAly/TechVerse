import Link from 'next/link';
import { products, collections, testimonials } from '@/lib/data';
import ProductCard from '@/components/ProductCard';
import HeroSlider from '@/components/HeroSlider';
import NewsletterForm from '@/components/NewsletterForm';

export default function HomePage() {
  return (
    <>
      <HeroSlider />

      <section className="section bg-dark">
        <div className="max-w-7xl mx-auto">
          <h2 className="section-title">Browse by Category</h2>
          <p className="section-subtitle">Explore our complete range of products</p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 mt-12">
            {collections.map(col => (
              <Link key={col.handle} href={`/collections/${col.handle}`} className="no-underline">
                <div className="card card-hover text-center p-8 cursor-pointer">
                  <div className="text-5xl mb-5">{col.icon}</div>
                  <h3 className="font-orbitron text-lg mb-2 text-primary">{col.title}</h3>
                  <p className="text-muted text-sm hidden sm:block">{col.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-dark">
        <div className="max-w-7xl mx-auto">
          <h2 className="section-title">Featured Products</h2>
          <p className="section-subtitle">Handpicked favorites just for you</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
            {products.slice(0, 8).map(p => <ProductCard key={p.id} product={p} />)}
          </div>
          <div className="text-center mt-12">
            <Link href="/collections/all" className="btn btn-secondary">View All Products</Link>
          </div>
        </div>
      </section>

      <section className="py-20 px-8 text-center border-y border-primary/20"
        style={{ background: 'linear-gradient(135deg,rgba(0,255,136,.1),rgba(0,212,255,.1))' }}>
        <div className="max-w-3xl mx-auto">
          <h2 className="font-orbitron text-5xl mb-4 gradient-text">Limited Time Offer</h2>
          <p className="text-muted text-xl mb-8">
            Get up to 30% off select premium electronics.
            Use code <strong className="text-primary">TECH10</strong> at checkout.
          </p>
          <Link href="/collections/all" className="btn btn-primary">Shop the Sale</Link>
        </div>
      </section>

      <section className="section bg-dark">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-title">Why TechVerse?</h2>
          <p className="section-subtitle">We go beyond selling tech — we deliver an experience</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {[
              { icon: '🚀', title: 'Fast Shipping',   desc: 'Free overnight shipping on orders over $50.' },
              { icon: '🛡️', title: '2-Year Warranty', desc: 'Extended warranty on every product.' },
              { icon: '💬', title: '24/7 Support',    desc: 'Expert tech support around the clock.' },
              { icon: '↩️', title: 'Easy Returns',    desc: '30-day hassle-free returns, no questions.' },
            ].map(s => (
              <div key={s.title} className="card card-hover text-center p-10">
                <div className="text-5xl mb-5">{s.icon}</div>
                <h3 className="font-orbitron text-xl mb-3 text-primary">{s.title}</h3>
                <p className="text-muted">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-8 bg-dark-alt border-y border-primary/10 text-center">
        <p className="text-muted text-xs tracking-[0.2em] uppercase mb-8">Authorized Retailer For</p>
        <div className="flex justify-center flex-wrap gap-10 items-center">
          {['SONY', 'SAMSUNG', 'APPLE', 'BOSE', 'LOGITECH', 'NVIDIA'].map(b => (
            <span key={b} className="font-orbitron text-xl font-bold text-muted/60 tracking-[0.15em]">{b}</span>
          ))}
        </div>
      </section>

      <section className="section bg-dark">
        <div className="max-w-7xl mx-auto">
          <h2 className="section-title">What Customers Say</h2>
          <p className="section-subtitle">Thousands of happy customers trust TechVerse</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {testimonials.map((t, i) => (
              <div key={i} className="card card-hover p-8">
                <div className="flex items-center gap-6 mb-6">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center
                                  text-xl font-bold text-dark flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg,#00ff88,#00d4ff)' }}>
                    {t.initials}
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-1">{t.name}</h4>
                    <div className="text-muted text-sm">{t.role}</div>
                  </div>
                </div>
                <div className="text-yellow-400 text-lg mb-3">★★★★★</div>
                <p className="text-muted leading-relaxed italic">&ldquo;{t.text}&rdquo;</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-8 bg-dark-alt border-t border-primary/10 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="section-title">Stay in the Loop</h2>
          <p className="section-subtitle">Subscribe for exclusive deals, new product launches, and tech news.</p>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
