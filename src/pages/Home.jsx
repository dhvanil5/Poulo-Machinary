import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Zap, Cpu, Gauge, Wrench, Shield, 
  MapPin, Phone, Mail, Clock, ArrowRight, ArrowUpRight 
} from 'lucide-react';
import airJetImg from '../assets/images/air_jet_machine.png';
import waterJetImg from '../assets/images/water_jet_machine.png';

export default function Home({ onInquire }) {
  const fadeInUp = {
    initial: { y: 30, opacity: 0 },
    whileInView: { y: 0, opacity: 1 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    initial: {},
    whileInView: {
      transition: {
        staggerChildren: 0.15
      }
    },
    viewport: { once: true, margin: "-100px" }
  };

  const industries = [
    { name: 'Apparel & Fashion', desc: 'Denim, cotton fabrics, shirtings, and suiting with high weft-insertion rates.', icon: Zap },
    { name: 'Home Furnishings', desc: 'Bedsheets, curtains, upholstery, and wide-width jacquard weaving.', icon: Cpu },
    { name: 'Industrial Geotextiles', desc: 'Reinforced tarpaulins, filtering fabrics, mesh, and agricultural nets.', icon: Wrench },
    { name: 'Technical & Medical', desc: 'Medical gauze, bandages, fiberglass, and carbon-fiber textiles.', icon: Shield }
  ];

  return (
    <div className="pt-20">
      {/* 1. Hero Section */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center bg-neutral-dark text-white overflow-hidden">
        {/* Animated Mesh/Gradient Background overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-dark via-neutral-dark/80 to-transparent z-10" />
        <div className="absolute inset-0 opacity-40 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-secondary/40 via-neutral-dark to-neutral-dark z-0 animate-pulse duration-10000" />
        
        {/* Abstract design elements */}
        <div className="absolute top-20 right-20 w-72 h-72 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />

        <div className="layout-container relative z-20 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="space-y-6 lg:col-span-5 xl:col-span-5"
          >
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-white/10 rounded-full border border-white/10">
              <span className="w-2 h-2 bg-accent rounded-full animate-ping" />
              <span className="text-[10px] uppercase font-bold tracking-widest text-accent">State-Of-The-Art Loom Manufacture</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight font-sans tracking-tight">
              Speed. Precision.<br />
              <span className="text-secondary bg-clip-text">Efficiency.</span>
            </h1>
            
            <p className="text-base text-white/70 font-light max-w-lg leading-relaxed">
              We design and manufacture premium industrial Airjet and Waterjet Loom Machines. Transform your textile operations with high-speed weaving, energy efficiency, and long-term durability.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                to="/products"
                className="inline-flex items-center justify-center px-6 py-3 font-semibold bg-accent text-neutral-dark rounded-lg shadow-lg hover:bg-opacity-90 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
              >
                Explore Machinery
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-6 py-3 font-semibold border border-white/20 hover:bg-white/10 rounded-lg transition-colors"
              >
                Request Quotation
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block relative lg:col-span-7 xl:col-span-7"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl group ring-1 ring-white/10">
              <img 
                src={airJetImg} 
                alt="Poulo Air Jet Loom Machine" 
                className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105" 
              />
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-neutral-dark/90 via-neutral-dark/50 to-transparent flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-accent">Highlighted Product</p>
                  <p className="text-sm font-semibold text-white">Poulo AJ-910 Air Jet Machine</p>
                </div>
                <Link to="/products" className="p-2 bg-white/10 hover:bg-accent hover:text-neutral-dark rounded-full text-white transition-colors">
                  <ArrowUpRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Company Introduction */}
      <section className="py-24 bg-white/80">
        <div className="layout-container grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div {...fadeInUp} className="space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-primary">
              Transforming the Textile Industry with Advanced Weaving Technology
            </h2>
            <p className="text-sm text-neutral-dark/70 leading-relaxed font-light">
              At **POULO**, we are dedicated to transforming the textile industry through advanced weaving technology, innovative engineering, and reliable machinery solutions. As a trusted manufacturer and supplier of high-performance Airjet and Waterjet Loom Machines, we empower textile manufacturers to achieve greater productivity, precision, fabric consistency, and operational excellence.
            </p>
            <p className="text-sm text-neutral-dark/70 leading-relaxed font-light">
              Our parent corporation, <strong>Qingdao Jinxinhejia Machinery Co., Ltd.</strong>, operates a state-of-the-art facility utilizing premium hardware components from global leaders such as SKF Bearings, Nachi Hydraulics, Nidec Motors, and Inovance Electronic Control units.
            </p>
            <div>
              <Link
                to="/about"
                className="inline-flex items-center text-sm font-bold text-secondary hover:text-primary transition-colors group"
              >
                Learn More About Our Capabilities
                <ArrowRight className="w-4 h-4 ml-1.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>

          <motion.div {...fadeInUp} className="relative aspect-[4/3] bg-neutral-light rounded-2xl overflow-hidden shadow-xl border border-neutral-mid/30">
            <img 
              src={waterJetImg} 
              alt="POULO Factory Assembly" 
              className="w-full h-full object-cover" 
            />
          </motion.div>
        </div>
      </section>

      {/* 3. Products Showcase */}
      <section className="py-24 bg-neutral-light border-y border-neutral-mid/30">
        <div className="layout-container">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <h2 className="text-3xl font-bold tracking-tight text-primary">Key Products Showcase</h2>
            <p className="text-sm text-neutral-dark/60 font-light">
              Our flagship automated industrial loom models engineered for high speed, low mechanical stress, and minimal maintenance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Air Jet Machine Card */}
            <motion.div 
              {...fadeInUp}
              className="bg-white rounded-2xl overflow-hidden shadow-xl border border-neutral-mid/50 flex flex-col justify-between group"
            >
              <div>
                <div className="relative overflow-hidden aspect-[16/10] bg-neutral-light/50">
                  <img src={airJetImg} alt="Air Jet Loom" className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-dark/60 via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-4 text-xs font-bold text-accent uppercase bg-primary px-3 py-1 rounded-full shadow">
                    Speed • Precision • Efficiency
                  </span>
                </div>
                <div className="p-8 space-y-4">
                  <h3 className="text-2xl font-bold text-primary">Poulo Air Jet Weaving Machine</h3>
                  <p className="text-xs text-neutral-dark/70 leading-relaxed font-light">
                    Designed for high-speed weaving with minimal yarn stress. Highly responsive electromagnetic air jet nozzle system, integrated dual-pressure compressor integration, and computerized weft-insertion profiles.
                  </p>
                  <ul className="grid grid-cols-2 gap-2 text-2xs font-semibold text-neutral-dark/80 pt-2">
                    <li className="flex items-center"><span className="w-1.5 h-1.5 bg-accent rounded-full mr-2" />Speed: Up to 1200 RPM</li>
                    <li className="flex items-center"><span className="w-1.5 h-1.5 bg-accent rounded-full mr-2" />Reed Width: 190cm - 360cm</li>
                    <li className="flex items-center"><span className="w-1.5 h-1.5 bg-accent rounded-full mr-2" />Shedding: Crank/Cam/Dobby</li>
                    <li className="flex items-center"><span className="w-1.5 h-1.5 bg-accent rounded-full mr-2" />Controls: Smart Touch Screen</li>
                  </ul>
                </div>
              </div>
              <div className="p-8 pt-0 flex gap-4">
                <Link to="/products" className="flex-1 text-center py-2.5 bg-primary hover:bg-primary-light text-white text-xs font-bold rounded-lg transition-colors">
                  Technical Specifications
                </Link>
                <button 
                  onClick={() => onInquire('Air Jet Weaving Loom')}
                  className="flex-1 py-2.5 bg-accent hover:bg-opacity-95 text-neutral-dark text-xs font-bold rounded-lg transition-colors"
                >
                  Send Inquiry
                </button>
              </div>
            </motion.div>

            {/* Water Jet Machine Card */}
            <motion.div 
              {...fadeInUp}
              className="bg-white rounded-2xl overflow-hidden shadow-xl border border-neutral-mid/50 flex flex-col justify-between group"
            >
              <div>
                <div className="relative overflow-hidden aspect-[16/10] bg-neutral-light/50">
                  <img src={waterJetImg} alt="Water Jet Loom" className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-dark/60 via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-4 text-xs font-bold text-accent uppercase bg-primary px-3 py-1 rounded-full shadow">
                    Powerful • Performance • Productivity
                  </span>
                </div>
                <div className="p-8 space-y-4">
                  <h3 className="text-2xl font-bold text-primary">Poulo Water Jet Weaving Machine</h3>
                  <p className="text-xs text-neutral-dark/70 leading-relaxed font-light">
                    Engineered for high-productivity weaving of hydrophobic synthetic fabrics (polyester, nylon, blends). Equipped with premium mechanical wear-resistance coating, optimized ceramic nozzles, and heavy-duty water pumps.
                  </p>
                  <ul className="grid grid-cols-2 gap-2 text-2xs font-semibold text-neutral-dark/80 pt-2">
                    <li className="flex items-center"><span className="w-1.5 h-1.5 bg-accent rounded-full mr-2" />Speed: Up to 1000 RPM</li>
                    <li className="flex items-center"><span className="w-1.5 h-1.5 bg-accent rounded-full mr-2" />Reed Width: 150cm - 340cm</li>
                    <li className="flex items-center"><span className="w-1.5 h-1.5 bg-accent rounded-full mr-2" />Shedding: Crank/Plain/Dobby</li>
                    <li className="flex items-center"><span className="w-1.5 h-1.5 bg-accent rounded-full mr-2" />Efficiency: Up to 96%</li>
                  </ul>
                </div>
              </div>
              <div className="p-8 pt-0 flex gap-4">
                <Link to="/products" className="flex-1 text-center py-2.5 bg-primary hover:bg-primary-light text-white text-xs font-bold rounded-lg transition-colors">
                  Technical Specifications
                </Link>
                <button 
                  onClick={() => onInquire('Water Jet Weaving Loom')}
                  className="flex-1 py-2.5 bg-accent hover:bg-opacity-95 text-neutral-dark text-xs font-bold rounded-lg transition-colors"
                >
                  Send Inquiry
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us */}
      <section className="py-24 bg-gradient-to-b from-white to-neutral-light/40">
        <div className="layout-container">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <div className="inline-flex items-center justify-center px-4 py-1.5 bg-secondary/10 border border-secondary/20 rounded-full">
              <span className="text-xs font-bold text-secondary uppercase tracking-widest">The Poulo Advantage</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight text-primary">
              Why Choose POULO Machinery
            </h2>
            <p className="text-base text-neutral-dark/60 font-light leading-relaxed">
              We blend continuous technological innovation with rugged industrial reliability, ensuring your production lines operate at peak performance with minimal downtime.
            </p>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10"
          >
            {/* Card 1 */}
            <motion.div 
              variants={fadeInUp} 
              className="group relative p-8 bg-white rounded-2xl shadow-md border border-neutral-mid/40 hover:border-secondary/50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 overflow-hidden"
            >
              <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-secondary/10 rounded-full blur-2xl group-hover:bg-secondary/20 transition-all duration-500" />
              <div className="relative z-10 space-y-5">
                <div className="w-14 h-14 bg-gradient-to-br from-secondary/20 to-secondary/5 text-secondary rounded-xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 shadow-inner">
                  <Zap className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-primary group-hover:text-secondary transition-colors duration-300">Unmatched Speed & Output</h3>
                <p className="text-sm text-neutral-dark/70 font-light leading-relaxed">
                  Our dual-drive architecture and advanced motor controllers guarantee stable, ultra-high-speed weaving up to <strong className="text-secondary font-semibold">1200 RPM</strong>, drastically multiplying your factory's yield.
                </p>
              </div>
            </motion.div>

            {/* Card 2 */}
            <motion.div 
              variants={fadeInUp} 
              className="group relative p-8 bg-white rounded-2xl shadow-md border border-neutral-mid/40 hover:border-accent/60 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 overflow-hidden"
            >
              <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-accent/10 rounded-full blur-2xl group-hover:bg-accent/20 transition-all duration-500" />
              <div className="relative z-10 space-y-5">
                <div className="w-14 h-14 bg-gradient-to-br from-accent/30 to-accent/5 text-primary rounded-xl flex items-center justify-center group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300 shadow-inner">
                  <Gauge className="w-7 h-7 text-accent" />
                </div>
                <h3 className="text-xl font-bold text-primary group-hover:text-accent transition-colors duration-300">Flawless Fabric Precision</h3>
                <p className="text-sm text-neutral-dark/70 font-light leading-relaxed">
                  Equipped with intelligent tension sensors and synchronized Electronic Let-Off / Take-Up systems to ensure <strong className="text-accent font-semibold">consistent density</strong> and defect-free fabric rolls.
                </p>
              </div>
            </motion.div>

            {/* Card 3 */}
            <motion.div 
              variants={fadeInUp} 
              className="group relative p-8 bg-white rounded-2xl shadow-md border border-neutral-mid/40 hover:border-secondary/50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 overflow-hidden"
            >
              <div className="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 bg-secondary/10 rounded-full blur-2xl group-hover:bg-secondary/20 transition-all duration-500" />
              <div className="relative z-10 space-y-5">
                <div className="w-14 h-14 bg-gradient-to-br from-secondary/20 to-secondary/5 text-secondary rounded-xl flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 shadow-inner">
                  <Cpu className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-primary group-hover:text-secondary transition-colors duration-300">Sustainable Efficiency</h3>
                <p className="text-sm text-neutral-dark/70 font-light leading-relaxed">
                  Next-generation optimized nozzle designs and smart solenoid valves cut compressed air usage by <strong className="text-secondary font-semibold">over 20%</strong>, significantly lowering your electrical footprint.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 5. Industries Served */}
      <section className="relative py-24 bg-slate-900 overflow-hidden">
        {/* Subtle dark background decoration */}
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-slate-900 z-0" />
        
        <div className="layout-container relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <div className="inline-flex items-center justify-center px-4 py-1.5 bg-white/10 border border-white/20 rounded-full">
              <span className="text-xs font-bold text-secondary uppercase tracking-widest">Global Applications</span>
            </div>
            <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight text-white">
              Industries We Serve
            </h2>
            <p className="text-base text-white/70 font-light leading-relaxed">
              POULO high-performance loom machines are engineered to weave structural and styling materials across a wide spectrum of demanding industrial sectors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {industries.map((ind, i) => (
              <motion.div
                key={i}
                whileHover={{ y: -8 }}
                className="group relative p-8 bg-white/5 rounded-2xl shadow-lg border border-white/10 hover:border-secondary/50 transition-all duration-500 overflow-hidden flex flex-col items-center text-center backdrop-blur-sm"
              >
                {/* Top border accent line */}
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-secondary to-accent transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                
                {/* Background glow on hover */}
                <div className="absolute inset-0 bg-gradient-to-b from-secondary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div className="relative z-10 space-y-5 flex flex-col items-center">
                  <div className="w-16 h-16 bg-white/10 text-secondary rounded-2xl flex items-center justify-center group-hover:bg-secondary group-hover:text-white transition-colors duration-500 shadow-inner">
                    <ind.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-bold text-white">{ind.name}</h3>
                  <p className="text-sm text-white/60 font-light leading-relaxed">
                    {ind.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Call To Action (CTA) Section */}
      <section className="py-16 bg-accent text-neutral-dark">
        <div className="layout-container flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-2">
            <h2 className="text-2xl lg:text-3xl font-extrabold font-sans">Ready to Optimize Your Textile Production Line?</h2>
            <p className="text-xs font-medium text-neutral-dark/80">Get connected with a product engineering specialist for customized pricing and setups.</p>
          </div>
          <button 
            onClick={() => onInquire('All Loom Machines')}
            className="px-6 py-3 bg-primary text-white font-bold text-sm rounded-lg shadow-lg hover:bg-primary-light transition-all flex items-center gap-1.5"
          >
            Get Live Quote
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* 7. Contact Details & Interactive Maps */}
      <section className="py-24 bg-white/80">
        <div className="layout-container grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Details */}
          <div className="space-y-8 lg:col-span-1">
            <div className="space-y-3">
              <h2 className="text-3xl font-bold tracking-tight text-primary">Get In Touch</h2>
              <p className="text-xs text-neutral-dark/60 font-light">
                Have technical questions or need parts/servicing support? Send us an email or drop by our factory office in Qingdao.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start space-x-3 text-xs">
                <MapPin className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-neutral-dark">Factory HQ</h4>
                  <p className="text-neutral-dark/70 mt-1 font-light">
                    @Poulo Machinery<br />
                    7 & 12 Keshav Textile Ind. Estate, Kareli, Sayan,<br />
                    Olpad, Surat, Gujarat, India, 394130.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-xs">
                <Phone className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-neutral-dark">Business Hotline</h4>
                  <p className="text-neutral-dark/70 mt-1 font-light">+91 81 41 722 722</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-xs">
                <Mail className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-neutral-dark">Emails</h4>
                  <p className="text-neutral-dark/70 mt-1 font-light">poulomachinery@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start space-x-3 text-xs">
                <Clock className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-neutral-dark">Operation Hours</h4>
                  <p className="text-neutral-dark/70 mt-1 font-light">Monday – Friday: 08:30 AM – 05:30 PM (CST)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Map Embed */}
          <div className="lg:col-span-2 relative h-[350px] lg:h-auto min-h-[350px] bg-neutral-light rounded-2xl overflow-hidden shadow-inner border border-neutral-mid">
            {/* Styled OpenStreetMap / Leaflet custom iframe mockup that looks premium */}
            <iframe 
              title="Poulo Machinery Location Map"
              src="https://maps.google.com/maps?q=7%20%26%2012%20Keshav%20Textile%20Ind.%20Estate,%20Kareli,%20Sayan,%20Olpad,%20Surat,%20Gujarat,%20India,%20394130&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-300"
              allowFullScreen=""
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
