export interface ColorSwatch {
  name: string;
  hex: string;
}

export interface ProductVariant {
  id: number;
  title: string;
  price: number;
  color?: ColorSwatch;
}

export interface Product {
  id: number;
  handle: string;
  title: string;
  price: number;
  compareAtPrice?: number;
  image: string;
  images: string[];
  description: string;
  category: string;
  brand: string;
  rating: number;
  variants: ProductVariant[];
  available: boolean;
  badge?: string;
}

export interface Collection {
  handle: string;
  title: string;
  description: string;
  image: string;
  icon: string;
}

export const collections: Collection[] = [
  { handle: 'smartphones', title: 'Smartphones', description: 'Latest flagship & mid-range devices',  image: 'https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=600', icon: '📱' },
  { handle: 'laptops',     title: 'Laptops',     description: 'Pro-grade computing powerhouses',      image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600', icon: '💻' },
  { handle: 'audio',       title: 'Audio',       description: 'Studio-quality sound experiences',     image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600', icon: '🎧' },
  { handle: 'wearables',   title: 'Wearables',   description: 'Smart tech for your lifestyle',        image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600', icon: '⌚' },
  { handle: 'gaming',      title: 'Gaming',       description: 'Next-gen gaming gear',                image: 'https://images.unsplash.com/photo-1593640408182-31c228b4f82d?w=600', icon: '🎮' },
  { handle: 'cameras',     title: 'Cameras',     description: 'Capture every moment in 4K',          image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600', icon: '📷' },
];

export const products: Product[] = [
  {
    id: 1, handle: 'nexus-pro-x15',
    title: 'Nexus Pro X15 Smartphone',
    price: 99900, compareAtPrice: 129900,
    image: 'https://images.unsplash.com/photo-1610041321327-b794c052db27?w=800',
    images: [
      'https://images.unsplash.com/photo-1610041321327-b794c052db27?w=800',
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800',
    ],
    description: 'The Nexus Pro X15 redefines mobile excellence. Powered by our custom NeuroChip™ processor and featuring a 200MP triple camera system, 6.8" ProMotion AMOLED display at 144Hz, and a 6000mAh silicon-carbon battery with 100W fast charging. IP68 rated with military-grade drop protection.',
    category: 'smartphones', brand: 'Nexus', rating: 4.8,
    variants: [
      { id: 101, title: '128GB / Midnight Black', price: 99900,  color: { name: 'Midnight Black', hex: '#1a1a2e' } },
      { id: 102, title: '256GB / Stellar Silver',  price: 109900, color: { name: 'Stellar Silver',  hex: '#c0c8d0' } },
      { id: 103, title: '512GB / Cosmic Blue',     price: 129900, color: { name: 'Cosmic Blue',     hex: '#1e40af' } },
    ],
    available: true, badge: 'SALE',
  },
  {
    id: 2, handle: 'ultrabook-titan-z',
    title: 'UltraBook Titan Z Pro',
    price: 189900, compareAtPrice: 219900,
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800',
    images: [
      'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800',
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800',
    ],
    description: 'Engineered for professionals who demand peak performance. The Titan Z features a 14-core AI processor, 32GB LPDDR5 RAM, 2TB NVMe SSD, and a stunning 4K OLED touchscreen. Just 12mm thin, 1.2kg, with 18-hour battery life.',
    category: 'laptops', brand: 'Titan', rating: 4.9,
    variants: [
      { id: 201, title: '16GB RAM / 512GB SSD', price: 189900, color: { name: 'Space Grey',  hex: '#6b7280' } },
      { id: 202, title: '32GB RAM / 1TB SSD',   price: 229900, color: { name: 'Starlight',   hex: '#f1f5f9' } },
    ],
    available: true, badge: 'NEW',
  },
  {
    id: 3, handle: 'quantum-buds-ultra',
    title: 'Quantum Buds Ultra ANC',
    price: 34900, compareAtPrice: 44900,
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800',
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800',
      'https://images.unsplash.com/photo-1572535641656-8c58c6f6e96b?w=800',
    ],
    description: 'Experience true audio liberation. 40dB active noise cancellation, spatial audio with head tracking, 36-hour total battery, custom 12mm dynamic drivers tuned for audiophile accuracy.',
    category: 'audio', brand: 'Quantum', rating: 4.7,
    variants: [
      { id: 301, title: 'Carbon Black', price: 34900, color: { name: 'Carbon Black', hex: '#111827' } },
      { id: 302, title: 'Pearl White',  price: 34900, color: { name: 'Pearl White',  hex: '#f8fafc' } },
      { id: 303, title: 'Sage Green',   price: 34900, color: { name: 'Sage Green',   hex: '#6b8f71' } },
    ],
    available: true, badge: 'BESTSELLER',
  },
  {
    id: 4, handle: 'apex-watch-series-7',
    title: 'Apex Watch Series 7',
    price: 59900, compareAtPrice: 69900,
    image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800',
    images: ['https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800'],
    description: 'Your health command center. ECG, blood oxygen, glucose monitoring, sleep tracking, always-on AMOLED display, 5ATM water resistance, and 14-day battery.',
    category: 'wearables', brand: 'Apex', rating: 4.6,
    variants: [
      { id: 401, title: '41mm / Black',  price: 59900, color: { name: 'Black',      hex: '#0f172a' } },
      { id: 402, title: '45mm / Silver', price: 64900, color: { name: 'Silver',     hex: '#e2e8f0' } },
      { id: 403, title: '45mm / Gold',   price: 69900, color: { name: 'Gold',       hex: '#b45309' } },
    ],
    available: true,
  },
  {
    id: 5, handle: 'vortex-gaming-headset',
    title: 'Vortex Pro Gaming Headset',
    price: 19900,
    image: 'https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=800',
    images: ['https://images.unsplash.com/photo-1612198188060-c7c2a3b66eae?w=800'],
    description: '7.1 Surround Sound, 50mm neodymium drivers, retractable noise-cancelling microphone, 270° flip-to-mute, RGB lighting with 16M colors. Compatible with PC, PS5, Xbox Series X.',
    category: 'gaming', brand: 'Vortex', rating: 4.5,
    variants: [
      { id: 501, title: 'Black RGB',  price: 19900, color: { name: 'Black',   hex: '#111827' } },
      { id: 502, title: 'White RGB',  price: 19900, color: { name: 'White',   hex: '#f1f5f9' } },
      { id: 503, title: 'Red',        price: 19900, color: { name: 'Red',     hex: '#dc2626' } },
    ],
    available: true,
  },
  {
    id: 6, handle: 'visionary-cam-8k',
    title: 'Visionary 8K Cinema Camera',
    price: 299900, compareAtPrice: 349900,
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800',
    images: ['https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800'],
    description: 'Professional 8K cinema-grade camera with a 61MP full-frame sensor, 14-stop dynamic range, in-body 5-axis stabilization, dual CFexpress Type B slots, and internal 8K RAW recording.',
    category: 'cameras', brand: 'Visionary', rating: 4.9,
    variants: [
      { id: 601, title: 'Body Only',          price: 299900, color: { name: 'Matte Black',  hex: '#1c1c1c' } },
      { id: 602, title: 'with 24-70mm Lens',  price: 399900, color: { name: 'Matte Black',  hex: '#1c1c1c' } },
    ],
    available: true, badge: 'PRO',
  },
  {
    id: 7, handle: 'storm-tab-ultra',
    title: 'Storm Tab Ultra 12.9"',
    price: 149900, compareAtPrice: 169900,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800',
    images: ['https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800'],
    description: '12.9" Liquid Retina XDR display, M3 Pro chip, 5G connectivity, USB-C 4.0, compatible with next-gen stylus and smart keyboard. Create anywhere.',
    category: 'laptops', brand: 'Storm', rating: 4.7,
    variants: [
      { id: 701, title: '128GB WiFi',  price: 149900, color: { name: 'Space Grey', hex: '#6b7280' } },
      { id: 702, title: '256GB 5G',    price: 179900, color: { name: 'Silver',     hex: '#e2e8f0' } },
      { id: 703, title: '256GB 5G',    price: 179900, color: { name: 'Midnight',   hex: '#1e1b4b' } },
    ],
    available: true,
  },
  {
    id: 8, handle: 'hyperx-gaming-chair',
    title: 'HyperX Throne Gaming Chair',
    price: 79900, compareAtPrice: 99900,
    image: 'https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=800',
    images: ['https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=800'],
    description: 'Ergonomic 4D armrests, lumbar support, 180° recline, cold-foam cushioning with breathable mesh back. Built for marathon sessions without compromising posture.',
    category: 'gaming', brand: 'HyperX', rating: 4.4,
    variants: [
      { id: 801, title: 'Black',     price: 79900, color: { name: 'Black',     hex: '#111827' } },
      { id: 802, title: 'Black/Red', price: 79900, color: { name: 'Black/Red', hex: '#7f1d1d' } },
      { id: 803, title: 'White',     price: 84900, color: { name: 'White',     hex: '#f8fafc' } },
    ],
    available: true,
  },
];

export function formatMoney(cents: number): string {
  return '$' + (cents / 100).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

export function getProductByHandle(handle: string): Product | undefined {
  return products.find(p => p.handle === handle);
}

export function getProductsByCategory(category: string, limit?: number): Product[] {
  const filtered = products.filter(p => p.category === category);
  return limit ? filtered.slice(0, limit) : filtered;
}

export const testimonials = [
  { name: 'Alex M.',   initials: 'AM', role: 'Tech Enthusiast',  text: 'The Nexus Pro X15 blew me away. The camera system is unreal — I\'ve retired my DSLR. TechVerse shipped it overnight and the unboxing experience was premium.' },
  { name: 'Sarah K.',  initials: 'SK', role: 'Software Engineer', text: 'Titan Z Pro is the best laptop I\'ve ever owned. 18-hour battery is no joke. Perfect for my dev work. Customer support helped me configure the RAM upgrade too.' },
  { name: 'James R.',  initials: 'JR', role: 'Music Producer',    text: 'Quantum Buds Ultra changed how I work. The ANC is insane — I can mix in a coffee shop now. Flat, accurate sound signature. Worth every penny.' },
  { name: 'Priya D.',  initials: 'PD', role: 'Content Creator',   text: 'Ordered the 8K camera and a Visionary lens kit. The dynamic range is incredible. TechVerse even threw in an extra battery. Will be a customer for life.' },
  { name: 'Chen L.',   initials: 'CL', role: 'Pro Gamer',         text: 'The Vortex headset positional audio is insane. I can hear footsteps through walls. Comfortable enough to wear 8+ hours. My whole squad upgraded after seeing mine.' },
  { name: 'Maria T.',  initials: 'MT', role: 'UX Designer',       text: 'Apex Watch tracks my stress levels accurately. The ECG feature alerted me to an irregular heartbeat I had no idea about. This device literally improved my health.' },
];
