import { collections, products } from '@/lib/data';
import ProductGrid from '@/components/ProductGrid';
import { notFound } from 'next/navigation';

export async function generateStaticParams() {
  return collections.map(c => ({ handle: c.handle }));
}

export default function CollectionPage({ params }: { params: { handle: string } }) {
  const collection = collections.find(c => c.handle === params.handle);
  if (!collection) notFound();

  const collectionProducts = products.filter(p => p.category === params.handle);

  return (
    <>
      <div className="relative h-72 overflow-hidden">
        <img
          src={collection.image}
          alt={collection.title}
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-3"
          style={{ background: 'linear-gradient(135deg,rgba(0,0,0,.7),rgba(0,0,0,.45))' }}
        >
          <span className="text-6xl">{collection.icon}</span>
          <h1 className="font-orbitron text-5xl gradient-text">{collection.title}</h1>
          <p className="text-white/80 text-xl">{collection.description}</p>
        </div>
      </div>

      <div className="section">
        {collectionProducts.length === 0 ? (
          <div className="text-center py-16 text-muted">
            <p className="text-2xl">No products in this category yet.</p>
          </div>
        ) : (
          <ProductGrid products={collectionProducts} />
        )}
      </div>
    </>
  );
}
