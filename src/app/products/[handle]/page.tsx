'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/lib/cart';
import { products, formatMoney, Product, ProductVariant } from '@/lib/data';
import ProductCard from '@/components/ProductCard';

export default function ProductPage({ params }: { params: { handle: string } }) {
  const product = products.find(p => p.handle === params.handle);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-6 text-center px-8">
        <span className="text-8xl">🔍</span>
        <h1 className="font-orbitron text-4xl text-primary">Product Not Found</h1>
        <Link href="/collections/all" className="btn btn-primary">Back to Shop</Link>
      </div>
    );
  }

  return <ProductDetail product={product} />;
}

function ProductDetail({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(product.variants[0]);
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) {
      addItem({
        productId: product.id,
        variantId: selectedVariant.id,
        title: product.title,
        variantTitle: selectedVariant.title,
        price: selectedVariant.price,
        image: product.image,
      });
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="px-8 pt-16 pb-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">

        <div>
          <div className="rounded-2xl overflow-hidden">
            <img
              src={product.images[activeImg]}
              alt={product.title}
              className="w-full max-h-[600px] object-cover"
            />
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-3 mt-4 flex-wrap">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 cursor-pointer transition-all duration-300
                    ${i === activeImg ? 'border-primary' : 'border-white/10 hover:border-primary/50'}`}
                >
                  <img src={img} alt={`View ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-6">
          <Link
            href={`/collections/${product.category}`}
            className="text-primary text-sm uppercase tracking-widest hover:underline"
          >
            {product.category}
          </Link>

          <h1 className="font-orbitron text-4xl leading-tight">{product.title}</h1>

          <div className="flex items-baseline gap-4">
            <span className="text-5xl font-bold text-primary">{formatMoney(selectedVariant.price)}</span>
            {product.compareAtPrice && selectedVariant.price < product.compareAtPrice && (
              <span className="text-xl text-muted line-through">{formatMoney(product.compareAtPrice)}</span>
            )}
          </div>

          {product.variants.length > 1 && (() => {
            const hasColours = product.variants.some(v => v.color);
            const colourVariants = product.variants.filter(
              (v, i, arr) => v.color && arr.findIndex(x => x.color?.hex === v.color?.hex) === i,
            );
            return (
              <div className="space-y-4">
                {hasColours && colourVariants.length > 1 && (
                  <div>
                    <p className="text-muted mb-3 text-sm">
                      Colour: <span className="text-text font-medium">{selectedVariant.color?.name}</span>
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {colourVariants.map(v => (
                        <button
                          key={v.id}
                          title={v.color!.name}
                          onClick={() => setSelectedVariant(v)}
                          className={`
                            relative w-10 h-10 rounded-full border-2 cursor-pointer
                            transition-all duration-200 hover:scale-110 focus:outline-none
                            ${v.id === selectedVariant.id
                              ? 'border-primary scale-110 ring-4 ring-primary/25'
                              : 'border-white/20 hover:border-primary/60'}
                          `}
                          style={{ backgroundColor: v.color!.hex }}
                        />
                      ))}
                    </div>
                  </div>
                )}
                <div>
                  <p className="text-muted mb-3 text-sm">Select Option:</p>
                  <div className="flex flex-wrap gap-3">
                    {product.variants.map(v => (
                      <button
                        key={v.id}
                        className={`variant-btn ${v.id === selectedVariant.id ? 'active' : ''}`}
                        onClick={() => setSelectedVariant(v)}
                      >
                        {v.title}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            );
          })()}

          <div>
            <p className="text-muted mb-3">Quantity:</p>
            <div className="flex items-center gap-5">
              <button className="qty-btn" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
              <span className="text-2xl font-bold w-10 text-center">{qty}</span>
              <button className="qty-btn" onClick={() => setQty(Math.min(10, qty + 1))}>+</button>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <button
              onClick={handleAdd}
              className={`btn btn-primary w-full text-lg ${added ? 'opacity-90' : ''}`}
            >
              {added ? '✓ Added to Cart!' : product.available ? 'Add to Cart' : 'Sold Out'}
            </button>
            <Link href="/cart" className="btn btn-secondary w-full block text-center text-lg">
              ⚡ Buy Now
            </Link>
          </div>

          <div className="flex flex-wrap gap-6 pt-4 border-t border-white/5">
            {[['🚀', 'Free Shipping'], ['🛡️', '2-Year Warranty'], ['↩️', '30-Day Returns'], ['🔒', 'Secure Payment']].map(([icon, label]) => (
              <div key={label} className="flex items-center gap-2 text-muted text-sm">
                <span>{icon}</span><span>{label}</span>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-white/5">
            <h3 className="font-orbitron text-base text-primary mb-3">Description</h3>
            <p className="text-muted leading-loose">{product.description}</p>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="max-w-7xl mx-auto mt-24">
          <h2 className="section-title mb-12">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {related.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      )}
    </div>
  );
}
