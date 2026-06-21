import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function WhatsAppFAB() {
  const [showTooltip, setShowTooltip] = useState(true);
  const phoneNumber = '8613864221234'; // Sample placeholder Chinese business line
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    'Hello Poulo Machinery, I am interested in inquiring about your Air Jet and Water Jet loom machines. Please provide product information and pricing.'
  )}`;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Tooltip dialog */}
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="mb-3 mr-1 bg-white text-neutral-dark rounded-xl p-4 shadow-2xl border border-neutral-mid/30 max-w-xs relative"
          >
            <button
              onClick={() => setShowTooltip(false)}
              className="absolute top-2 right-2 p-0.5 text-neutral-dark/45 hover:text-neutral-dark hover:bg-neutral-mid/20 rounded-full transition-colors"
              aria-label="Close message"
            >
              <X className="w-3.5 h-3.5" />
            </button>
            <div className="flex items-start space-x-2">
              <div className="w-2.5 h-2.5 bg-green-500 rounded-full animate-ping mt-1 flex-shrink-0" />
              <div>
                <p className="text-xs font-bold text-neutral-dark">Poulo Machinery Support</p>
                <p className="text-2xs text-neutral-dark/70 mt-1 leading-normal">
                  Looking for quick quotes or tech details? Weave a message to us on WhatsApp!
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Action Button */}
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 bg-[#25D366] hover:bg-[#20ba59] text-white rounded-full flex items-center justify-center shadow-xl cursor-pointer relative transition-colors"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7 fill-white text-[#25D366]" />
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-green-500 text-[9px] font-bold text-white items-center justify-center">1</span>
        </span>
      </motion.a>
    </div>
  );
}
