import { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { productsList } from '../data/products';

export default function Products({ onInquire }) {
  const [filter, setFilter] = useState('all');

  const filteredProducts = productsList.filter(prod => {
    if (filter === 'all') return true;
    return prod.category === filter;
  });

  return (
    <div className="pt-20 pb-32 min-h-screen bg-neutral-light">
      
      {/* Page Header */}
      <section className="bg-primary text-white py-16 mb-12">
        <div className="layout-container text-center space-y-4">
          <span className="text-xs uppercase font-bold tracking-widest text-accent bg-white/10 px-4 py-1.5 rounded-full inline-block">
            Our Weaving Range
          </span>
          <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight">
            Premium Textile Looms
          </h1>
          <p className="text-sm text-white/80 max-w-2xl mx-auto font-light leading-relaxed">
            Choose between high-speed automated Air Jet looms and high-yield, heavy-duty Water Jet loom models configured for your yarn specs.
          </p>
        </div>
      </section>

      <div className="layout-container pb-40 mb-12">

        {/* Filters Panel */}
        <div className="flex justify-center space-x-3 mb-10">
          {['all', 'air', 'water'].map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 text-xs font-semibold rounded-lg shadow-2xs border transition-all uppercase tracking-wider ${
                filter === cat
                  ? 'bg-primary text-white border-primary'
                  : 'bg-white text-neutral-dark/80 border-neutral-mid hover:border-secondary hover:text-secondary'
              }`}
            >
              {cat === 'all' ? 'All Machines' : cat === 'air' ? 'Air Jet Looms' : 'Water Jet Looms'}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {filteredProducts.map(prod => (
            <ProductCard
              key={prod.id}
              product={prod}
              onInquire={onInquire}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
