import { motion } from 'framer-motion';
import { Shirt, Home, ShieldAlert, HeartPulse, Check, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Industries() {
  const fadeInUp = {
    initial: { y: 30, opacity: 0 },
    whileInView: { y: 0, opacity: 1 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  const industries = [
    {
      id: 'apparel',
      title: 'Apparel & Fashion Fabrics',
      desc: 'Denim, cotton shirting, trouser fabrics, fine wool, and synthetic sportswear require reliable high-speed weft insertion. Our precision looms deliver flawless weaving density even under maximum production rates, ensuring zero-defect premium fabrics.',
      icon: Shirt,
      color: 'bg-blue-50 text-blue-600',
      fabrics: ['Premium Denim (Heavy Weight)', 'Fine Cotton & Linen Shirtings', 'Stretch Sportswear Synthetics', 'Polyester-Cotton Blended Suiting'],
      specs: 'Recommended: Poulo AJ-910 Air Jet Loom',
      link: '/products/1'
    },
    {
      id: 'home',
      title: 'Home Furnishings & Upholstery',
      desc: 'Wide-width bedding, heavy jacquard curtains, table cloths, and upholstery fabrics demand broad reed widths and extremely steady yarn tension control. Our electronic synchronization handles varying density seamlessly for beautiful home textiles.',
      icon: Home,
      color: 'bg-amber-50 text-amber-600',
      fabrics: ['Seamless King-Size Bedsheets', 'Jacquard Draperies and Curtains', 'Microfiber Cleaning Fabrics', 'Heavy Canvas and Upholstery Coverings'],
      specs: 'Recommended: Poulo AJ-910 Wide-Reed Models',
      link: '/products/1'
    },
    {
      id: 'industrial',
      title: 'Industrial & Geotextiles',
      desc: 'Heavy-duty construction fabrics, agricultural nets, windbreak grids, filtering meshes, and PVC tarpaulins require massive beating-up strength and structural durability. Our water jet looms offer the ideal heavy-duty weaving solution for tough synthetics.',
      icon: ShieldAlert,
      color: 'bg-emerald-50 text-emerald-600',
      fabrics: ['Reinforced Road-Construction Geotextiles', 'PVC Tarpaulins and Outdoor Awnings', 'High-Density Filtration Netting', 'Agro-Shading Wind Grids'],
      specs: 'Recommended: Poulo WJ-851 Water Jet Loom',
      link: '/products/2'
    },
    {
      id: 'medical',
      title: 'Technical & Medical Textiles',
      desc: 'Surgical gauze, hygienic bandages, fiberglass insulation, carbon fiber weaving, and automotive airbags demand absolute precision and sterile weaving environments. Our integrated telemetry ensures complete quality control for critical textiles.',
      icon: HeartPulse,
      color: 'bg-rose-50 text-rose-600',
      fabrics: ['Sterilized Medical Gauze & Cotton Bandages', 'Fiberglass Electronics Circuit Backings', 'Automotive Safety Airbags', 'Reinforced Carbon-Fiber Prepregs'],
      specs: 'Recommended: Poulo AJ-910 Air Jet Loom',
      link: '/products/1'
    }
  ];

  return (
    <div className="min-h-screen bg-white/80 pt-28 pb-24">
      
      {/* Premium Hero Section */}
      <section className="py-16 mb-20 text-center px-4 bg-primary text-white">
        <div className="max-w-4xl mx-auto">
          <span className="text-sm font-bold uppercase tracking-widest text-accent bg-white/10 px-4 py-2 rounded-full mb-6 inline-block">
            Global Applications
          </span>
          <h1 className="text-4xl lg:text-6xl font-extrabold text-white font-sans leading-tight mb-6">
            Industries We Serve
          </h1>
          <p className="text-lg lg:text-xl text-white/80 font-medium leading-relaxed max-w-2xl mx-auto">
            Discover how POULO high-performance looms transform raw yarns into premium fabrics for fashion, home, construction, and advanced medical sectors worldwide.
          </p>
        </div>
      </section>

      {/* Main Content Layout */}
      <section className="layout-container max-w-6xl mx-auto">
        <div className="space-y-16">
          {industries.map((ind, i) => (
            <motion.div
              key={ind.id}
              initial="initial"
              whileInView="whileInView"
              viewport={{ once: true, margin: "-100px" }}
              variants={fadeInUp}
              className="bg-white border border-gray-100 rounded-3xl p-8 lg:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all flex flex-col lg:flex-row gap-12 group"
            >
              {/* Left Column: Icon & Info */}
              <div className="lg:w-1/2 flex flex-col">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 ${ind.color}`}>
                  <ind.icon className="w-8 h-8" />
                </div>
                <h2 className="text-3xl font-extrabold text-gray-900 mb-4 group-hover:text-primary transition-colors">
                  {ind.title}
                </h2>
                <p className="text-gray-600 text-base leading-relaxed mb-8 flex-grow">
                  {ind.desc}
                </p>
                
                <div className="mt-auto pt-6 border-t border-gray-100">
                  <p className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-widest">
                    Machine Match
                  </p>
                  <Link 
                    to={ind.link}
                    className="inline-flex items-center text-primary font-bold hover:text-secondary transition-colors"
                  >
                    {ind.specs}
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>

              {/* Right Column: Applications List */}
              <div className="lg:w-1/2 bg-gray-50 rounded-2xl p-8 border border-gray-100 flex flex-col justify-center">
                <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
                  Key Applications
                </h3>
                <ul className="space-y-4">
                  {ind.fabrics.map((fabric, j) => (
                    <li key={j} className="flex items-start bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                      <div className="bg-green-100 p-1.5 rounded-full mr-4 mt-0.5 flex-shrink-0">
                        <Check className="w-4 h-4 text-green-600" />
                      </div>
                      <span className="text-gray-700 font-medium leading-snug">{fabric}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Call to action */}
      <section className="layout-container max-w-4xl mx-auto mt-24 text-center bg-gray-50 rounded-3xl p-12 border border-gray-100">
        <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Have a specialized weaving requirement?</h2>
        <p className="text-gray-500 font-medium mb-8">Our engineers can customize loom specifications to match your exact fabric needs.</p>
        <Link 
          to="/contact"
          className="inline-flex justify-center items-center px-8 py-4 bg-primary hover:bg-primary-light text-white font-bold rounded-xl transition-all shadow-md hover:shadow-lg"
        >
          Contact Our Engineering Team
        </Link>
      </section>

    </div>
  );
}
