'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/lib/cart';
import { collections } from '@/lib/data';

export default function Header() {
  const { itemCount } = useCart();
  const [megaOpen, setMegaOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header
        className="fixed w-full z-[999] border-b border-primary/10"
        style={{ top: 40, background: 'rgba(10,14,39,0.95)', backdropFilter: 'blur(10px)' }}
      >
        <div className="max-w-[1600px] mx-auto flex items-center justify-between px-8 py-5">
          <Link href="/" className="font-orbitron text-2xl font-black uppercase gradient-text">
            TechVerse
          </Link>

          <ul className="hidden lg:flex items-center list-none gap-0">
            <li
              onMouseEnter={() => setMegaOpen('cats')}
              onMouseLeave={() => setMegaOpen(null)}
            >
              <button className="nav-link">
                Shop by Category <span className="text-xs">▼</span>
              </button>
              <div className={`mega-menu ${megaOpen === 'cats' ? 'open' : ''}`}>
                <div className="max-w-5xl mx-auto px-8 py-12 grid grid-cols-[280px_1fr] gap-12">
                  <div className="flex flex-col gap-1">
                    {collections.map(c => (
                      <Link key={c.handle} href={`/collections/${c.handle}`} className="mega-menu-link">
                        {c.icon} {c.title}
                      </Link>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-8">
                    {collections.slice(0, 2).map(c => (
                      <Link key={c.handle} href={`/collections/${c.handle}`}
                        className="rounded-2xl overflow-hidden h-60 relative cursor-pointer
                                   group transition-all duration-300 hover:-translate-y-1 hover:shadow-glow">
                        <img src={c.image} alt={c.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        <div className="absolute inset-0 flex items-end justify-center pb-6 text-white text-xl font-semibold"
                          style={{ background: 'linear-gradient(to top, rgba(0,0,0,.9), transparent 60%)' }}>
                          {c.title}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </li>

            <li
              onMouseEnter={() => setMegaOpen('cols')}
              onMouseLeave={() => setMegaOpen(null)}
            >
              <button className="nav-link">
                Collections <span className="text-xs">▼</span>
              </button>
              <div className={`mega-menu ${megaOpen === 'cols' ? 'open' : ''}`}>
                <div className="max-w-5xl mx-auto px-8 py-12 grid grid-cols-[280px_1fr] gap-12">
                  <div className="flex flex-col gap-1">
                    {['✨ Best Sellers', '🆕 New Arrivals', '💰 On Sale', '💎 Premium'].map(label => (
                      <Link key={label} href="/collections/all" className="mega-menu-link">{label}</Link>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-8">
                    {[
                      { img: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600', label: 'Best Sellers' },
                      { img: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=600', label: 'Premium' },
                    ].map(({ img, label }) => (
                      <Link key={label} href="/collections/all"
                        className="rounded-2xl overflow-hidden h-60 relative cursor-pointer
                                   group transition-all duration-300 hover:-translate-y-1 hover:shadow-glow">
                        <img src={img} alt={label} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        <div className="absolute inset-0 flex items-end justify-center pb-6 text-white text-xl font-semibold"
                          style={{ background: 'linear-gradient(to top, rgba(0,0,0,.9), transparent 60%)' }}>
                          {label}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </li>

            <li><Link href="/pages/about" className="nav-link">About</Link></li>
            <li><Link href="/pages/contact" className="nav-link">Contact</Link></li>
          </ul>

          <div className="flex items-center gap-5">
            <Link href="/search" className="text-text text-xl hover:text-primary transition-colors hover:scale-110 inline-block">🔍</Link>
            <Link href="/account" className="text-text text-xl hover:text-primary transition-colors hover:scale-110 inline-block">👤</Link>
            <Link href="/cart" className="text-text text-xl hover:text-primary transition-colors hover:scale-110 inline-block relative">
              🛒
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent text-white text-xs font-bold px-1.5 py-0.5 rounded-full leading-none">
                  {itemCount}
                </span>
              )}
            </Link>
            <button
              className="lg:hidden flex flex-col justify-between w-6 h-5 bg-none border-none cursor-pointer gap-1"
              onClick={() => setMobileOpen(true)}
            >
              <span className="block h-0.5 w-full bg-text rounded" />
              <span className="block h-0.5 w-full bg-text rounded" />
              <span className="block h-0.5 w-full bg-text rounded" />
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-menu ${mobileOpen ? 'open' : ''}`}>
        <button
          onClick={() => setMobileOpen(false)}
          className="w-full text-right text-2xl text-text mb-6 bg-none border-none cursor-pointer hover:text-primary transition-colors"
        >✕</button>
        <ul className="list-none space-y-4">
          <li className="font-orbitron font-bold text-xl text-text py-2">Shop by Category</li>
          <ul className="pl-6 space-y-2">
            {collections.map(c => (
              <li key={c.handle}>
                <Link href={`/collections/${c.handle}`} onClick={() => setMobileOpen(false)}
                  className="text-text text-lg font-medium block py-1 hover:text-primary hover:pl-3 transition-all">
                  {c.icon} {c.title}
                </Link>
              </li>
            ))}
          </ul>
          <li className="font-orbitron font-bold text-xl text-text pt-4 pb-2">Collections</li>
          <ul className="pl-6 space-y-2">
            {['✨ Best Sellers', '🆕 New Arrivals', '💰 On Sale', '💎 Premium'].map(l => (
              <li key={l}><Link href="/collections/all" onClick={() => setMobileOpen(false)}
                className="text-text text-lg block py-1 hover:text-primary hover:pl-3 transition-all">{l}</Link></li>
            ))}
          </ul>
          <li><Link href="/pages/about" onClick={() => setMobileOpen(false)} className="text-text text-lg block py-2 hover:text-primary transition-colors">About</Link></li>
          <li><Link href="/pages/contact" onClick={() => setMobileOpen(false)} className="text-text text-lg block py-2 hover:text-primary transition-colors">Contact</Link></li>
          <li>
            <Link href="/cart" onClick={() => setMobileOpen(false)} className="text-text text-lg block py-2 hover:text-primary transition-colors">
              🛒 Cart {itemCount > 0 && `(${itemCount})`}
            </Link>
          </li>
        </ul>
      </div>
    </>
  );
}
