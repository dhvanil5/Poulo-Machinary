import { motion } from 'framer-motion';
import { Settings2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ProductCard({ product, onInquire }) {
  const { name, subtitle, image, specsSummary } = product;

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="bg-white rounded-xl overflow-hidden shadow-md border border-gray-100 flex flex-col justify-between h-full group transition-all"
    >
      <div>
        {/* Card Image Container - Clean White */}
        <div className="relative overflow-hidden h-[300px] w-full bg-white flex items-center justify-center p-6 border-b border-gray-50">
          <img
            src={image}
            alt={name}
            className="relative z-10 w-full h-full object-contain transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute top-4 left-4 bg-gray-100 text-primary text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded shadow-sm z-20">
            {product.category === 'air' ? 'Air Jet Loom' : 'Water Jet Loom'}
          </div>
        </div>

        {/* Product Details Content */}
        <div className="p-6 bg-white">
          <h3 className="text-xl font-bold text-gray-900 font-sans leading-tight group-hover:text-primary transition-colors">
            {name}
          </h3>
          <p className="text-xs text-gray-500 mt-1.5 tracking-wide uppercase font-semibold">
            {subtitle}
          </p>
          
          <div className="border-t border-gray-100 my-5" />
          
          {/* Key Specs Summary */}
          <ul className="space-y-2.5">
            {specsSummary.map((spec, i) => (
              <li key={i} className="flex items-start text-sm text-gray-600 font-medium">
                <span className="w-1.5 h-1.5 bg-primary rounded-full mr-3 mt-2 flex-shrink-0" />
                <span className="leading-snug">{spec}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Action Buttons - Side by Side but very clear */}
      <div className="p-6 pt-2 bg-white flex gap-3">
        <Link
          to={`/products/${product.id}`}
          className="flex-1 inline-flex items-center justify-center px-4 py-3 bg-white border-2 border-primary text-primary hover:bg-primary hover:text-white rounded-lg text-sm font-bold transition-colors shadow-sm"
        >
          <Settings2 className="w-4 h-4 mr-2" />
          Details & Specs
        </Link>
        <button
          onClick={() => onInquire(name)}
          className="flex-1 inline-flex items-center justify-center px-4 py-3 bg-primary hover:bg-primary-light rounded-lg text-sm font-bold text-white transition-all shadow-sm group/inq"
        >
          Inquire Now
          <ArrowRight className="w-4 h-4 ml-1.5 group-hover/inq:translate-x-1 transition-transform" />
        </button>
      </div>
    </motion.div>
  );
}
