'use client';
import { useState, useMemo } from 'react';
import { Product, formatMoney, collections } from '@/lib/data';
import ProductCard from './ProductCard';

interface Props {
  products: Product[];
  showCategoryFilter?: boolean;
}

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'rating' | 'name';

const PRICE_RANGES = [
  { label: 'Under $50',        min: 0,      max: 5000   },
  { label: '$50 – $200',       min: 5000,   max: 20000  },
  { label: '$200 – $500',      min: 20000,  max: 50000  },
  { label: '$500 – $1,000',    min: 50000,  max: 100000 },
  { label: 'Over $1,000',      min: 100000, max: Infinity },
];

export default function ProductGrid({ products, showCategoryFilter = false }: Props) {
  const [sortBy,           setSortBy]           = useState<SortKey>('featured');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedColours,  setSelectedColours]  = useState<Set<string>>(new Set());
  const [selectedBrands,   setSelectedBrands]   = useState<Set<string>>(new Set());
  const [priceRangeIdx,    setPriceRangeIdx]    = useState<number | null>(null);
  const [onSaleOnly,       setOnSaleOnly]        = useState(false);
  const [sidebarOpen,      setSidebarOpen]       = useState(false);

  // ── derive filter options from the product list ──────
  const allColours = useMemo(() => {
    const map = new Map<string, string>(); // hex → name
    products.forEach(p =>
      p.variants.forEach(v => {
        if (v.color && !map.has(v.color.hex)) map.set(v.color.hex, v.color.name);
      }),
    );
    return [...map.entries()].map(([hex, name]) => ({ hex, name }));
  }, [products]);

  const allBrands = useMemo(() =>
    [...new Set(products.map(p => p.brand))].sort(), [products]);

  const filtered = useMemo(() => {
    let list = [...products];

    if (selectedCategory) list = list.filter(p => p.category === selectedCategory);

    if (selectedColours.size)
      list = list.filter(p =>
        p.variants.some(v => v.color && selectedColours.has(v.color.hex)),
      );

    if (selectedBrands.size)
      list = list.filter(p => selectedBrands.has(p.brand));

    if (priceRangeIdx !== null) {
      const { min, max } = PRICE_RANGES[priceRangeIdx];
      list = list.filter(p => p.price >= min && p.price <= max);
    }

    if (onSaleOnly) list = list.filter(p => p.compareAtPrice && p.compareAtPrice > p.price);

    switch (sortBy) {
      case 'price-asc':  list.sort((a, b) => a.price - b.price); break;
      case 'price-desc': list.sort((a, b) => b.price - a.price); break;
      case 'rating':     list.sort((a, b) => b.rating - a.rating); break;
      case 'name':       list.sort((a, b) => a.title.localeCompare(b.title)); break;
    }

    return list;
  }, [products, selectedCategory, selectedColours, selectedBrands, priceRangeIdx, onSaleOnly, sortBy]);

  const toggleSet = (set: Set<string>, val: string): Set<string> => {
    const next = new Set(set);
    next.has(val) ? next.delete(val) : next.add(val);
    return next;
  };

  const activeFilterCount =
    (selectedCategory ? 1 : 0) +
    selectedColours.size +
    selectedBrands.size +
    (priceRangeIdx !== null ? 1 : 0) +
    (onSaleOnly ? 1 : 0);

  const clearAll = () => {
    setSelectedCategory(null);
    setSelectedColours(new Set());
    setSelectedBrands(new Set());
    setPriceRangeIdx(null);
    setOnSaleOnly(false);
  };

  const Sidebar = () => (
    <div className="space-y-8">
      {activeFilterCount > 0 && (
        <button
          onClick={clearAll}
          className="w-full text-sm text-accent border border-accent/30 rounded-xl py-2
                     hover:bg-accent/10 transition-colors"
        >
          Clear all filters ({activeFilterCount})
        </button>
      )}

      {showCategoryFilter && (
        <FilterSection title="Category">
          {collections.map(c => (
            <FilterRow
              key={c.handle}
              label={`${c.icon} ${c.title}`}
              checked={selectedCategory === c.handle}
              onChange={() => setSelectedCategory(
                selectedCategory === c.handle ? null : c.handle,
              )}
            />
          ))}
        </FilterSection>
      )}

      {allColours.length > 0 && (
        <FilterSection title="Colour">
          <div className="flex flex-wrap gap-3 pt-1">
            {allColours.map(({ hex, name }) => (
              <button
                key={hex}
                title={name}
                onClick={() => setSelectedColours(toggleSet(selectedColours, hex))}
                className={`
                  relative w-8 h-8 rounded-full border-2 cursor-pointer
                  transition-all duration-200 hover:scale-110 focus:outline-none
                  ${selectedColours.has(hex)
                    ? 'border-primary scale-110 ring-2 ring-primary/30'
                    : 'border-white/20 hover:border-primary/50'}
                `}
                style={{ backgroundColor: hex }}
              >
                {selectedColours.has(hex) && (
                  <span className="absolute inset-0 flex items-center justify-center text-xs font-bold"
                    style={{ color: isLight(hex) ? '#000' : '#fff' }}>
                    ✓
                  </span>
                )}
              </button>
            ))}
          </div>
          {selectedColours.size > 0 && (
            <p className="text-xs text-muted mt-2">
              {[...selectedColours].map(h => allColours.find(c => c.hex === h)?.name).join(', ')}
            </p>
          )}
        </FilterSection>
      )}

      {allBrands.length > 1 && (
        <FilterSection title="Brand">
          {allBrands.map(b => (
            <FilterRow
              key={b}
              label={b}
              checked={selectedBrands.has(b)}
              onChange={() => setSelectedBrands(toggleSet(selectedBrands, b))}
            />
          ))}
        </FilterSection>
      )}

      <FilterSection title="Price">
        {PRICE_RANGES.map((r, i) => (
          <FilterRow
            key={r.label}
            label={r.label}
            checked={priceRangeIdx === i}
            onChange={() => setPriceRangeIdx(priceRangeIdx === i ? null : i)}
          />
        ))}
      </FilterSection>

      <FilterSection title="Deals">
        <label className="flex items-center gap-3 cursor-pointer group">
          <div
            onClick={() => setOnSaleOnly(!onSaleOnly)}
            className={`relative w-11 h-6 rounded-full transition-colors duration-200 cursor-pointer
              ${onSaleOnly ? 'bg-primary' : 'bg-dark-light border border-white/20'}`}
          >
            <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-200
              ${onSaleOnly ? 'translate-x-5' : 'translate-x-0.5'}`} />
          </div>
          <span className="text-sm text-text group-hover:text-primary transition-colors">On Sale Only</span>
        </label>
      </FilterSection>
    </div>
  );

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-8">
      <div className="flex items-center justify-between gap-4 mb-8 flex-wrap">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden flex items-center gap-2 btn btn-secondary !py-2.5 !px-5 !text-sm !rounded-xl"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M3 4h18M7 8h10M10 12h4" />
            </svg>
            Filters
            {activeFilterCount > 0 && (
              <span className="bg-primary text-dark text-xs font-bold px-1.5 py-0.5 rounded-full">
                {activeFilterCount}
              </span>
            )}
          </button>
          <p className="text-muted text-sm">
            <span className="text-text font-semibold">{filtered.length}</span> product{filtered.length !== 1 ? 's' : ''}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-muted text-sm hidden sm:block">Sort by:</span>
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value as SortKey)}
            className="!w-auto !py-2.5 !px-4 !rounded-xl text-sm cursor-pointer"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
            <option value="rating">Top Rated</option>
            <option value="name">Name A–Z</option>
          </select>
        </div>
      </div>

      <div className="flex gap-8">
        <aside className="hidden lg:block w-64 flex-shrink-0 self-start sticky top-40">
          <div className="card p-6">
            <h2 className="font-orbitron text-base text-primary mb-6 pb-3 border-b border-primary/15">
              Filters
            </h2>
            <Sidebar />
          </div>
        </aside>

        <div className="flex-1 min-w-0">
          {filtered.length === 0 ? (
            <div className="text-center py-24 text-muted">
              <div className="text-7xl mb-5">🔍</div>
              <h3 className="font-orbitron text-2xl text-text mb-3">No products match</h3>
              <p className="mb-6">Try adjusting or clearing your filters.</p>
              <button onClick={clearAll} className="btn btn-primary">Clear Filters</button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
              {filtered.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>

      {sidebarOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/70 z-[200]"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 w-80 max-w-[90vw] bg-dark-alt z-[201]
                          overflow-y-auto p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-orbitron text-lg text-primary">Filters</h2>
              <button
                onClick={() => setSidebarOpen(false)}
                className="text-muted hover:text-text text-2xl bg-none border-none cursor-pointer"
              >✕</button>
            </div>
            <Sidebar />
            <button
              onClick={() => setSidebarOpen(false)}
              className="btn btn-primary w-full mt-8"
            >
              View {filtered.length} Result{filtered.length !== 1 ? 's' : ''}
            </button>
          </div>
        </>
      )}
    </div>
  );
}

function FilterSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="font-orbitron text-xs text-muted uppercase tracking-widest mb-3">{title}</h3>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function FilterRow({
  label, checked, onChange,
}: { label: string; checked: boolean; onChange: () => void }) {
  return (
    <label className="flex items-center gap-3 cursor-pointer group">
      <div
        onClick={onChange}
        className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-all flex-shrink-0
          ${checked ? 'bg-primary border-primary' : 'border-white/20 group-hover:border-primary/60'}`}
      >
        {checked && <span className="text-dark text-[10px] font-black leading-none">✓</span>}
      </div>
      <span
        onClick={onChange}
        className={`text-sm transition-colors ${checked ? 'text-primary' : 'text-text group-hover:text-primary'}`}
      >
        {label}
      </span>
    </label>
  );
}

function isLight(hex: string): boolean {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return (r * 299 + g * 587 + b * 114) / 1000 > 128;
}
