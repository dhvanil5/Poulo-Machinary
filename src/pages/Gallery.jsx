import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ZoomIn, X, Image as ImageIcon } from 'lucide-react';
import airJetImg from '../assets/images/air_jet_machine.png';
import waterJetImg from '../assets/images/water_jet_machine.jpg';
import associateImg from '../assets/images/associate_partners.jpg';
import aboutImg from '../assets/images/about_us.jpg';
import certImg from '../assets/images/certifications.jpg';

export default function Gallery() {
  const [filter, setFilter] = useState('all');
  const [activeImage, setActiveImage] = useState(null);

  const galleryItems = [
    {
      id: 1,
      title: 'Poulo AJ-910 Air Jet Loom',
      category: 'machines',
      image: airJetImg,
      desc: 'Demonstration unit of our automated high-speed air jet loom showcasing ELO feed rollers and main controller terminal.'
    },
    {
      id: 2,
      title: 'Poulo WJ-851 Water Jet Loom',
      category: 'machines',
      image: waterJetImg,
      desc: 'High-density synthetic fabric weaving water jet loom equipped with anti-rust mechanical coatings.'
    },
    {
      id: 3,
      title: 'Associate Technical Partners',
      category: 'partners',
      image: associateImg,
      desc: 'Logo showcase of key suppliers integrating components like SKF bearings, Nachi valves, and Nidec motors.'
    },
    {
      id: 4,
      title: 'Factory Assembly Hall',
      category: 'factory',
      image: aboutImg,
      desc: 'Inside the main assembly and stress-testing facility for Poulo loom machines in Qingdao, China.'
    },
    {
      id: 5,
      title: 'Certifications & Credentials',
      category: 'certifications',
      image: certImg,
      desc: 'Displaying our High-Tech Enterprise Certificate and Software copyright registration details.'
    }
  ];

  const filteredItems = galleryItems.filter(item => {
    if (filter === 'all') return true;
    return item.category === filter;
  });

  return (
    <div className="pt-24 min-h-screen bg-neutral-light">
      <div className="layout-container py-12">
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-xs uppercase font-bold tracking-widest text-secondary bg-secondary/15 px-3 py-1 rounded-full">
            Visual Portfolio
          </span>
          <h1 className="text-3xl lg:text-4xl font-extrabold text-primary font-sans">
            Machinery & Facility Gallery
          </h1>
          <p className="text-sm text-neutral-dark/60 font-light leading-relaxed">
            Take a visual tour of our high-performance weaving machines, corporate certifications, and assembly floor in Qingdao.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {[
            { id: 'all', label: 'All Media' },
            { id: 'machines', label: 'Weaving Machines' },
            { id: 'factory', label: 'Assembly Floor' },
            { id: 'certifications', label: 'Certifications' },
            { id: 'partners', label: 'Associate Partners' }
          ].map(btn => (
            <button
              key={btn.id}
              onClick={() => setFilter(btn.id)}
              className={`px-4 py-2 text-2xs font-semibold rounded-lg shadow-2xs border uppercase tracking-wider transition-colors ${
                filter === btn.id
                  ? 'bg-primary text-white border-primary'
                  : 'bg-white text-neutral-dark/80 border-neutral-mid hover:border-secondary hover:text-secondary'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map(item => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                className="bg-white rounded-xl overflow-hidden shadow border border-neutral-mid/30 group flex flex-col justify-between"
              >
                {/* Image Container with Zoom hover */}
                <div className="relative aspect-[4/3] bg-neutral-light overflow-hidden cursor-pointer" onClick={() => setActiveImage(item)}>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103"
                  />
                  <div className="absolute inset-0 bg-neutral-dark/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="p-3 bg-white/20 backdrop-blur-md rounded-full text-white shadow-lg border border-white/20">
                      <ZoomIn className="w-5 h-5" />
                    </div>
                  </div>
                </div>

                {/* Info Text */}
                <div className="p-5 space-y-1 bg-white border-t border-neutral-mid/20">
                  <h4 className="text-sm font-bold text-primary">{item.title}</h4>
                  <p className="text-3xs text-neutral-dark/65 font-light leading-normal">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Viewer Modal */}
      <AnimatePresence>
        {activeImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveImage(null)}
              className="absolute inset-0 bg-neutral-dark/90 backdrop-blur-xs"
            />

            {/* Viewer Content */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl z-10 flex flex-col"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveImage(null)}
                className="absolute top-4 right-4 p-2 bg-neutral-dark/80 text-white rounded-full hover:bg-neutral-dark z-20 shadow-md transition-colors"
                aria-label="Close viewer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Media Container */}
              <div className="aspect-[16/10] bg-black">
                <img
                  src={activeImage.image}
                  alt={activeImage.title}
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Details Footer */}
              <div className="p-6 bg-white space-y-2 border-t border-neutral-mid/30">
                <div className="flex items-center space-x-2">
                  <ImageIcon className="w-4 h-4 text-secondary" />
                  <span className="text-2xs uppercase tracking-widest font-extrabold text-neutral-dark/40">{activeImage.category}</span>
                </div>
                <h3 className="text-lg font-bold text-primary font-sans">{activeImage.title}</h3>
                <p className="text-xs text-neutral-dark/70 font-light leading-relaxed">{activeImage.desc}</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
