import { useState, useEffect } from 'react';
import { X, Send, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function InquiryModal({ isOpen, onClose, selectedProduct }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    product: selectedProduct || 'Air Jet Loom',
    message: `We would like to request technical specifications and a quotation for the ${selectedProduct || 'Air Jet Loom'}.`
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Update selected product when prop changes
  useEffect(() => {
    if (selectedProduct) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setFormData(prev => ({
        ...prev,
        product: selectedProduct,
        message: `We would like to request technical specifications and a quotation for the ${selectedProduct}.`
      }));
    }
  }, [selectedProduct]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API delivery
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      // Clear form after 2 seconds
      setTimeout(() => {
        setIsSubmitted(false);
        onClose();
        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          product: '',
          message: ''
        });
      }, 2500);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-neutral-dark/60 backdrop-blur-sm"
          />

          {/* Modal Content */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl overflow-hidden z-10 border border-neutral-mid/30"
          >
            {/* Header */}
            <div className="px-6 py-4 bg-primary text-white flex items-center justify-between">
              <div className="flex flex-col">
                <h3 className="font-bold text-lg">Send Machinery Inquiry</h3>
                <p className="text-3xs text-white/70 font-light mt-0.5">Poulo Machinery Global Sales Network</p>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Area */}
            <div className="p-6">
              {isSubmitted ? (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <CheckCircle2 className="w-16 h-16 text-green-500 mb-4 animate-bounce" />
                  <h4 className="text-xl font-bold text-neutral-dark">Inquiry Submitted!</h4>
                  <p className="text-sm text-neutral-dark/60 max-w-xs mt-2">
                    Our textile engineering sales team will contact you at <strong>{formData.email}</strong> within 12 hours with catalog pricing.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-2xs font-bold text-neutral-dark/80 mb-1 uppercase tracking-wider" htmlFor="name">Full Name *</label>
                      <input
                        required
                        type="text"
                        name="name"
                        id="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-3 py-2 text-xs border border-neutral-mid rounded-lg focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary/20"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="block text-2xs font-bold text-neutral-dark/80 mb-1 uppercase tracking-wider" htmlFor="company">Company Name</label>
                      <input
                        type="text"
                        name="company"
                        id="company"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-3 py-2 text-xs border border-neutral-mid rounded-lg focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary/20"
                        placeholder="Textile Mill Ltd"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-2xs font-bold text-neutral-dark/80 mb-1 uppercase tracking-wider" htmlFor="email">Work Email *</label>
                      <input
                        required
                        type="email"
                        name="email"
                        id="email"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-3 py-2 text-xs border border-neutral-mid rounded-lg focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary/20"
                        placeholder="name@company.com"
                      />
                    </div>
                    <div>
                      <label className="block text-2xs font-bold text-neutral-dark/80 mb-1 uppercase tracking-wider" htmlFor="phone">Phone / WhatsApp *</label>
                      <input
                        required
                        type="tel"
                        name="phone"
                        id="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-3 py-2 text-xs border border-neutral-mid rounded-lg focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary/20"
                        placeholder="+1 555-0199"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-2xs font-bold text-neutral-dark/80 mb-1 uppercase tracking-wider" htmlFor="product">Loom Model *</label>
                    <select
                      name="product"
                      id="product"
                      value={formData.product}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-xs border border-neutral-mid rounded-lg bg-white focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary/20"
                    >
                      <option value="Air Jet Machine">Air Jet Weaving Loom</option>
                      <option value="Water Jet Machine">Water Jet Weaving Loom</option>
                      <option value="High Speed Electronic Jacquard">High Speed Electronic Jacquard</option>
                      <option value="Auxiliary Equipment">Weft Feeder / Compressor Accessories</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-2xs font-bold text-neutral-dark/80 mb-1 uppercase tracking-wider" htmlFor="message">Message Requirements *</label>
                    <textarea
                      required
                      name="message"
                      id="message"
                      rows="3"
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-3 py-2 text-xs border border-neutral-mid rounded-lg focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary/20"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center py-2.5 bg-accent hover:bg-opacity-90 text-neutral-dark font-bold text-sm rounded-lg shadow-md transition-all duration-200"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-neutral-dark" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Sending RFQ...
                      </span>
                    ) : (
                      <>
                        Submit Inquiry (Get RFQ)
                        <Send className="w-4 h-4 ml-1.5" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
