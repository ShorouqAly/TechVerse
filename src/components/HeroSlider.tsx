'use client';
import { useEffect } from 'react';

const slides = [
  { heading: 'Discover the Future', sub: 'Revolutionary smartphones with cutting-edge features', btn: 'Explore Now', link: '/collections/smartphones', bg: 'https://images.unsplash.com/photo-1636489951222-2af65c1d9ae3?w=1600' },
  { heading: 'Power Your Work', sub: 'Premium laptops engineered for excellence', btn: 'Shop Laptops', link: '/collections/laptops', bg: 'https://images.unsplash.com/photo-1526509867162-5b0c0d1b4b33?w=1600' },
  { heading: 'Immersive Audio', sub: 'Studio-quality sound perfection', btn: 'Discover Audio', link: '/collections/audio', bg: 'https://images.unsplash.com/photo-1610041321327-b794c052db27?w=1600' },
  { heading: 'Next-Gen Gaming', sub: 'Dominate every match with pro gear', btn: 'Shop Gaming', link: '/collections/gaming', bg: 'https://images.unsplash.com/photo-1729520126776-2235a6baa1f5?w=1600' },
];

export default function HeroSlider() {
  useEffect(() => {
    let current = 0;
    const slideEls = document.querySelectorAll<HTMLElement>('.hero-slide');
    const bulletEls = document.querySelectorAll<HTMLElement>('.hero-bullet');

    const go = (n: number) => {
      slideEls[current].classList.remove('active');
      bulletEls[current]?.classList.remove('!w-10', 'rounded-[10px]', '!bg-primary', '!border-primary');
      current = (n + slideEls.length) % slideEls.length;
      slideEls[current].classList.add('active');
      bulletEls[current]?.classList.add('!w-10', 'rounded-[10px]', '!bg-primary', '!border-primary');
    };

    const interval = setInterval(() => go(current + 1), 5000);
    document.getElementById('hero-prev')?.addEventListener('click', () => go(current - 1));
    document.getElementById('hero-next')?.addEventListener('click', () => go(current + 1));
    bulletEls.forEach((b, i) => b.addEventListener('click', () => go(i)));

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-[700px] overflow-hidden">
      {slides.map((s, i) => (
        <div key={i} className={`hero-slide${i === 0 ? ' active' : ''}`}>
          <img src={s.bg} alt={s.heading} className="w-full h-full object-cover" />
          <div className="absolute inset-0"
            style={{ background: 'linear-gradient(135deg,rgba(0,0,0,.7),rgba(0,0,0,.45))' }} />
          <div className="absolute top-1/2 left-[10%] -translate-y-1/2 z-10 max-w-[80%] w-[900px] text-white">
            <h2 className="font-orbitron text-5xl sm:text-6xl mb-6 drop-shadow-2xl">{s.heading}</h2>
            <p className="text-2xl mb-8 drop-shadow-lg">{s.sub}</p>
            <a href={s.link} className="btn btn-primary">{s.btn}</a>
          </div>
        </div>
      ))}

      {['prev', 'next'].map(dir => (
        <button key={dir} id={`hero-${dir}`}
          className="hidden sm:flex absolute top-1/2 -translate-y-1/2 z-20 w-14 h-14 rounded-full
                     items-center justify-center text-white text-2xl cursor-pointer
                     border-2 border-white/40 hover:bg-primary hover:border-primary
                     hover:text-dark transition-all duration-300"
          style={{ [dir === 'prev' ? 'left' : 'right']: '2rem', background: 'rgba(255,255,255,.2)', backdropFilter: 'blur(10px)' }}
        >
          {dir === 'prev' ? '‹' : '›'}
        </button>
      ))}

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {slides.map((_, i) => (
          <div key={i}
            className={`hero-bullet w-3 h-3 rounded-full cursor-pointer transition-all duration-300
                        border-2 border-white/60 bg-white/50
                        ${i === 0 ? '!w-10 rounded-[10px] !bg-primary !border-primary' : ''}`}
          />
        ))}
      </div>
    </section>
  );
}
