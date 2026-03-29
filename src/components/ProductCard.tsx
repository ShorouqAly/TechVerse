'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/lib/cart';
import { Product, formatMoney, ProductVariant } from '@/lib/data';

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  // deduplicate colours by hex so we don't repeat the same swatch
  const colourVariants = product.variants.filter(
    (v, i, arr) =>
      v.color && arr.findIndex(x => x.color?.hex === v.color?.hex) === i,
  );

  const [activeVariant, setActiveVariant] = useState<ProductVariant>(
    colourVariants[0] ?? product.variants[0],
  );
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addItem({
      productId: product.id,
      variantId: activeVariant.id,
      title: product.title,
      variantTitle: activeVariant.title,
      price: activeVariant.price,
      image: product.image,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  const badgeClass =
    product.badge === 'NEW'        ? 'badge badge-new'
    : product.badge === 'BESTSELLER' ? 'badge badge-best'
    : product.badge === 'PRO'        ? 'badge badge-pro'
    : product.badge               ? 'badge'
    : null;

  const stars = Math.round(product.rating);

  return (
    <div className="product-card group">
      <div className="product-image-wrap">
        {badgeClass && <span className={badgeClass}>{product.badge}</span>}
        <Link href={`/products/${product.handle}`} tabIndex={-1}>
          <img src={product.image} alt={product.title} loading="lazy" />
        </Link>
      </div>

      <div className="product-info">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs font-semibold text-primary/70 uppercase tracking-widest">
            {product.brand}
          </span>
          <span className="flex items-center gap-1 text-xs text-yellow-400">
            {'★'.repeat(stars)}{'☆'.repeat(5 - stars)}
            <span className="text-muted ml-1">{product.rating}</span>
          </span>
        </div>

        <h3 className="product-title">
          <Link href={`/products/${product.handle}`} className="hover:text-primary transition-colors">
            {product.title}
          </Link>
        </h3>

        <div className="product-price">
          {formatMoney(activeVariant.price)}
          {product.compareAtPrice && activeVariant.price < product.compareAtPrice && (
            <span className="text-sm font-normal text-muted line-through ml-2">
              {formatMoney(product.compareAtPrice)}
            </span>
          )}
        </div>

        {colourVariants.length > 1 && (
          <div className="flex items-center gap-2 mb-4">
            {colourVariants.map(v => (
              <button
                key={v.id}
                title={v.color!.name}
                onClick={() => setActiveVariant(v)}
                className={`
                  w-6 h-6 rounded-full border-2 transition-all duration-200 cursor-pointer
                  hover:scale-110 focus:outline-none
                  ${v.id === activeVariant.id
                    ? 'border-primary scale-110 ring-2 ring-primary/30'
                    : 'border-white/20 hover:border-primary/60'}
                `}
                style={{ backgroundColor: v.color!.hex }}
              />
            ))}
            <span className="text-xs text-muted ml-1">{activeVariant.color?.name}</span>
          </div>
        )}

        <Link
          href={`/products/${product.handle}`}
          className="btn btn-primary w-full block text-center mt-auto mb-3 text-sm !py-3"
        >
          View Product
        </Link>
        <button
          onClick={handleAdd}
          className={`btn w-full text-sm !py-3 transition-all ${
            added
              ? 'btn-primary opacity-80'
              : 'btn-secondary'
          }`}
        >
          {added ? '✓ Added!' : '⚡ Add to Cart'}
        </button>
      </div>
    </div>
  );
}
