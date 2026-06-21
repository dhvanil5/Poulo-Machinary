import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import { productsList } from '../data/products';

export default function ProductDetails({ onInquire }) {
  const { id } = useParams();
  const product = productsList.find(p => p.id === parseInt(id));

  if (!product) {
    return <Navigate to="/products" replace />;
  }

  // Split specs into two balanced columns based on actual row count
  const specsList = product.details.specs || [];
  let totalRows = 0;
  specsList.forEach(group => {
    totalRows += 1 + Object.keys(group.items).length; // 1 for header + N for items
  });

  const targetHalf = totalRows / 2;
  const leftSpecs = [];
  const rightSpecs = [];
  let currentRows = 0;

  specsList.forEach(group => {
    const groupRows = 1 + Object.keys(group.items).length;
    // Push to left if it's empty, or if adding half this group keeps us closer to the target
    if (leftSpecs.length === 0 || currentRows + (groupRows / 2) <= targetHalf) {
      leftSpecs.push(group);
      currentRows += groupRows;
    } else {
      rightSpecs.push(group);
    }
  });

  return (
    <div className="min-h-screen bg-white/80 pt-32 pb-24">
      <div className="layout-container max-w-6xl mx-auto">
        
        {/* Top Navigation */}
        <div className="mb-8 border-b border-gray-100 pb-6 flex justify-between items-center">
          <Link 
            to="/products"
            className="inline-flex items-center text-sm font-semibold text-gray-500 hover:text-primary transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Products
          </Link>
          <span className="text-xs font-bold uppercase tracking-widest text-primary bg-gray-50 px-3 py-1 rounded">
            {product.category === 'air' ? 'Air Jet Series' : 'Water Jet Series'}
          </span>
        </div>

        {/* Hero Section: Image and Details Side by Side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-16">
          
          {/* Left: Image (No Box) */}
          <div className="flex items-center justify-center w-full h-[500px]">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-contain drop-shadow-md"
            />
          </div>

          {/* Right: Title & Overview */}
          <div className="flex flex-col h-full justify-center">
            <h1 className="text-4xl font-extrabold text-gray-900 font-sans leading-tight mb-3">
              {product.name}
            </h1>
            <p className="text-lg text-primary font-medium mb-8">
              {product.subtitle}
            </p>

            <div className="prose prose-sm text-gray-600 mb-10 leading-relaxed">
              <p>{product.details.intro}</p>
            </div>

            <button
              onClick={() => onInquire(product.name)}
              className="w-full sm:w-auto inline-flex justify-center items-center px-10 py-4 bg-primary hover:bg-primary-light text-white text-base font-bold rounded shadow-md"
            >
              Send Inquiry for {product.name}
            </button>
          </div>
        </div>

        {/* Details Section - Full Width Split Layout */}
        <div className="border-t border-gray-200 pt-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Technical Specifications</h3>
          
          <div className={`grid grid-cols-1 ${rightSpecs.length > 0 ? 'lg:grid-cols-2' : ''} gap-8 mb-16`}>
            
            {/* Left Column Table */}
            <div className="bg-white border-t border-l border-r border-gray-300 overflow-hidden h-fit">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-primary text-white">
                    <th className="px-6 py-3 font-bold w-1/3 border-r border-white/20">Item</th>
                    <th className="px-6 py-3 font-bold">Specification</th>
                  </tr>
                </thead>
                <tbody>
                  {leftSpecs.map((group, gIndex) => (
                    <React.Fragment key={`left-${gIndex}`}>
                      <tr className="bg-blue-100/50">
                        <td colSpan="2" className="px-6 py-2.5 font-bold text-primary border-b border-gray-300">
                          {group.group}
                        </td>
                      </tr>
                      {Object.entries(group.items).map(([key, val], i) => (
                        <tr key={`left-${gIndex}-${i}`} className="border-b border-gray-200 hover:bg-gray-50">
                          <td className="px-6 py-3 font-semibold text-gray-800 w-1/3 border-r border-gray-200 align-top">
                            {key}
                          </td>
                          <td className="px-6 py-3 text-gray-700 leading-relaxed">
                            {val}
                          </td>
                        </tr>
                      ))}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Right Column Table */}
            {rightSpecs.length > 0 && (
              <div className="bg-white border-t border-l border-r border-gray-300 overflow-hidden h-fit">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-primary text-white">
                      <th className="px-6 py-3 font-bold w-1/3 border-r border-white/20">Item</th>
                      <th className="px-6 py-3 font-bold">Specification</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rightSpecs.map((group, gIndex) => (
                      <React.Fragment key={`right-${gIndex}`}>
                        <tr className="bg-blue-100/50">
                          <td colSpan="2" className="px-6 py-2.5 font-bold text-primary border-b border-gray-300">
                            {group.group}
                          </td>
                        </tr>
                        {Object.entries(group.items).map(([key, val], i) => (
                          <tr key={`right-${gIndex}-${i}`} className="border-b border-gray-200 hover:bg-gray-50">
                            <td className="px-6 py-3 font-semibold text-gray-800 w-1/3 border-r border-gray-200 align-top">
                              {key}
                            </td>
                            <td className="px-6 py-3 text-gray-700 leading-relaxed">
                              {val}
                            </td>
                          </tr>
                        ))}
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Options List */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Optional Upgrades</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {product.details.options.map((opt, i) => (
                <div
                  key={i}
                  className="flex items-start p-4 bg-gray-50 border border-gray-200 rounded"
                >
                  <Check className="w-5 h-5 text-green-600 mr-3 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-800 font-medium text-sm leading-relaxed">{opt}</span>
                </div>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}
