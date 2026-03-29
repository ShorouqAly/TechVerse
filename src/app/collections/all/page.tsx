import { products } from '@/lib/data';
import ProductGrid from '@/components/ProductGrid';

export default function AllCollectionsPage() {
  return (
    <div className="section">
      <div className="max-w-7xl mx-auto mb-12 text-center">
        <h1 className="section-title">All Products</h1>
        <p className="section-subtitle">Explore our complete range of premium electronics</p>
      </div>
      <ProductGrid products={products} showCategoryFilter />
    </div>
  );
}
