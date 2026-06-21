import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  MapPin, Phone, Mail, Clock, MessageSquare, 
  Send, CheckCircle 
} from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    product: 'Air Jet Machine',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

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
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          name: '',
          email: '',
          phone: '',
          company: '',
          product: 'Air Jet Machine',
          message: ''
        });
      }, 3000);
    }, 1500);
  };

  const phoneNumber = '8613864221234';
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    'Hello Poulo Machinery sales team, I would like to request product pricing and specs information.'
  )}`;

  return (
    <div className="pt-24 min-h-screen bg-neutral-light">
      {/* Header */}
      <section className="bg-primary text-white py-16">
        <div className="layout-container text-center space-y-3">
          <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight">Contact Us</h1>
          <p className="text-xs text-white/70 max-w-xl mx-auto font-light leading-relaxed">
            Reach out to our global sales offices, schedule a factory inspection in Qingdao, or request immediate technical help.
          </p>
        </div>
      </section>

      {/* Contact Panel */}
      <section className="py-20">
        <div className="layout-container grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Info cards - 5 columns */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            {/* Core details */}
            <div className="bg-white p-8 rounded-2xl border border-neutral-mid/45 shadow-sm space-y-6">
              <h3 className="text-lg font-bold text-primary border-b border-neutral-mid/30 pb-3 font-sans">
                Global Headquarters
              </h3>

              <div className="space-y-4">
                <div className="flex items-start text-xs">
                  <MapPin className="w-5 h-5 text-secondary flex-shrink-0 mr-3 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-neutral-dark">Factory HQ Address</h4>
                    <p className="text-neutral-dark/70 mt-1 font-light leading-relaxed">
                      Qingdao Jinxinhejia Machinery Co., Ltd.<br />
                      Wangtai Textile Machinery Industrial Zone, Huangdao District,<br />
                      Qingdao, Shandong Province, China
                    </p>
                  </div>
                </div>

                <div className="flex items-start text-xs">
                  <Phone className="w-5 h-5 text-secondary flex-shrink-0 mr-3 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-neutral-dark">Sales Hotline</h4>
                    <p className="text-neutral-dark/70 mt-1 font-light">+86-532-86851234 (Global RFQ Desk)</p>
                  </div>
                </div>

                <div className="flex items-start text-xs">
                  <Mail className="w-5 h-5 text-secondary flex-shrink-0 mr-3 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-neutral-dark">E-mail Contacts</h4>
                    <p className="text-neutral-dark/70 mt-1 font-light">sales@poulomachinery.com (Inquiries)<br />info@poulomachinery.com (Corporate)</p>
                  </div>
                </div>

                <div className="flex items-start text-xs">
                  <Clock className="w-5 h-5 text-secondary flex-shrink-0 mr-3 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-neutral-dark">Operations Office Hours</h4>
                    <p className="text-neutral-dark/70 mt-1 font-light">Monday – Friday: 08:30 AM – 05:30 PM (CST)</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick WhatsApp Redirection */}
            <div className="bg-[#25D366]/10 border border-[#25D366]/30 p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-start space-x-3 text-left">
                <MessageSquare className="w-8 h-8 text-[#25D366] flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-neutral-dark">Need an instant response?</h4>
                  <p className="text-3xs text-neutral-dark/70 mt-0.5 font-light leading-normal">
                    Chat with a loom configuration technician now via WhatsApp for real-time video inspections or parts catalogs.
                  </p>
                </div>
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-4 py-2 bg-[#25D366] hover:bg-[#20ba59] text-white text-[11px] font-bold rounded-lg shadow-sm text-center transition-colors flex-shrink-0"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Form - 7 columns */}
          <div className="lg:col-span-7 bg-white p-8 lg:p-10 rounded-2xl border border-neutral-mid/45 shadow-sm">
            {isSubmitted ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center justify-center py-20 text-center space-y-4"
              >
                <CheckCircle className="w-16 h-16 text-green-500 animate-bounce" />
                <h3 className="text-2xl font-bold text-primary font-sans">Message Dispatched!</h3>
                <p className="text-xs text-neutral-dark/65 max-w-sm font-light leading-relaxed">
                  Thank you for contacting Poulo Machinery. Your inquiry is being reviewed by our regional agent. We will email a catalog to <strong>{formData.email}</strong> shortly.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-primary font-sans">Request Information & RFQ</h3>
                  <p className="text-2xs text-neutral-dark/50 mt-1 font-light">Fill out the form below and our sales team will draft a detailed quotation layout.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-2xs font-bold text-neutral-dark/85 mb-1.5 uppercase tracking-wide" htmlFor="name">Your Name *</label>
                    <input
                      required
                      type="text"
                      name="name"
                      id="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 text-xs border border-neutral-mid rounded-lg focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary/20"
                      placeholder="Jane Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-2xs font-bold text-neutral-dark/85 mb-1.5 uppercase tracking-wide" htmlFor="company">Company Name</label>
                    <input
                      type="text"
                      name="company"
                      id="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 text-xs border border-neutral-mid rounded-lg focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary/20"
                      placeholder="Asia Weaving Corp"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-2xs font-bold text-neutral-dark/85 mb-1.5 uppercase tracking-wide" htmlFor="email">Email Address *</label>
                    <input
                      required
                      type="email"
                      name="email"
                      id="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 text-xs border border-neutral-mid rounded-lg focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary/20"
                      placeholder="jane@company.com"
                    />
                  </div>
                  <div>
                    <label className="block text-2xs font-bold text-neutral-dark/85 mb-1.5 uppercase tracking-wide" htmlFor="phone">Phone / Mobile *</label>
                    <input
                      required
                      type="tel"
                      name="phone"
                      id="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-3.5 py-2.5 text-xs border border-neutral-mid rounded-lg focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary/20"
                      placeholder="+86-138-0000-0000"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-2xs font-bold text-neutral-dark/85 mb-1.5 uppercase tracking-wide" htmlFor="product">Loom Machinery Selection *</label>
                  <select
                    name="product"
                    id="product"
                    value={formData.product}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 text-xs border border-neutral-mid rounded-lg bg-white focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary/20"
                  >
                    <option value="Air Jet Machine">Poulo AJ-910 Air Jet Loom</option>
                    <option value="Water Jet Machine">Poulo WJ-851 Water Jet Loom</option>
                    <option value="All Loom Machines">Request Both Models (Air + Water Jet)</option>
                    <option value="General Inquiry">General Machinery Partnership / Parts</option>
                  </select>
                </div>

                <div>
                  <label className="block text-2xs font-bold text-neutral-dark/85 mb-1.5 uppercase tracking-wide" htmlFor="message">Message Requirements *</label>
                  <textarea
                    required
                    name="message"
                    id="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-3.5 py-2.5 text-xs border border-neutral-mid rounded-lg focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary/20"
                    placeholder="Provide details about your yarn counts (warp/weft), density targets, and warp let-off specifications..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 bg-accent hover:bg-opacity-95 text-neutral-dark text-xs font-bold uppercase tracking-wider rounded-lg shadow-md transition-all flex items-center justify-center gap-1.5"
                >
                  {isSubmitting ? (
                    <span className="flex items-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-neutral-dark" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Transmitting Inquiry...
                    </span>
                  ) : (
                    <>
                      Send Message
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Map Embed Section */}
      <section className="bg-white/80 border-t border-neutral-mid/30">
        <div className="w-full h-[450px]">
          <iframe 
            title="Huangdao District Wangtaizhen Factory Location Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d102927.87679869503!2d120.01529124483758!3d35.95293627964407!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3598506558117d91%3A0xe54dbf11bb9e54d!2sWangtaizhen%2C%20Huangdao%2C%20Qingdao%2C%20Shandong%2C%20China!5e0!3m2!1sen!2sus!4v1718873052624!5m2!1sen!2sus"
            className="w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-300"
            allowFullScreen=""
            loading="lazy"
          />
        </div>
      </section>
    </div>
  );
}
