'use client';
import { useState } from 'react';
import { products } from '@/lib/data';
import ProductCard from '@/components/ProductCard';

export default function SearchPage() {
  const [query, setQuery] = useState('');

  const results = query.length > 1
    ? products.filter(p =>
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <div className="section">
      <div className="max-w-7xl mx-auto">
        <h1 className="section-title">Search</h1>

        <div className="max-w-2xl mx-auto mb-12">
          <input
            type="search"
            placeholder="Search for products..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="text-xl py-5 px-6"
            autoFocus
          />
        </div>

        {query.length > 1 && (
          <>
            <p className="text-center text-muted mb-8">
              {results.length} result{results.length !== 1 ? 's' : ''} for &ldquo;{query}&rdquo;
            </p>
            {results.length === 0 ? (
              <div className="text-center text-muted py-16">
                <div className="text-7xl mb-5">🔍</div>
                <p className="text-xl">No products found. Try a different search term.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {results.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
