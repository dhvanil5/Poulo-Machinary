import { motion } from 'framer-motion';
import { ShieldCheck, Target, Eye, Wrench, Landmark, Settings } from 'lucide-react';
import aboutImg from '../assets/images/about_us.jpg';
import certImg from '../assets/images/certifications.jpg';

export default function About() {
  const fadeInUp = {
    initial: { y: 25, opacity: 0 },
    whileInView: { y: 0, opacity: 1 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.5 }
  };

  const values = [
    { title: 'Quality Assurance', desc: 'Every loom is subjected to 72 hours of continuous high-speed stress-testing before shipping.', icon: ShieldCheck },
    { title: 'Engineering Innovation', desc: 'In-house R&D team collaborating with international partners to optimize fluid dynamics and weaving speeds.', icon: Settings },
    { title: 'Customer Satisfaction', desc: 'Global support response within 12 hours with available on-site setup technicians.', icon: Target }
  ];

  return (
    <div className="pt-24 min-h-screen bg-neutral-light">
      {/* Page Header */}
      <section className="bg-primary text-white py-16">
        <div className="layout-container text-center space-y-3">
          <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight">About Poulo Machinery</h1>
          <p className="text-xs text-white/70 max-w-xl mx-auto font-light leading-relaxed">
            Learn about our corporate values, manufacturing capabilities, and parent organization, Qingdao Jinxinhejia Machinery Co., Ltd.
          </p>
        </div>
      </section>

      {/* Main Story & Image */}
      <section className="py-20 bg-white/80">
        <div className="layout-container grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div {...fadeInUp} className="space-y-6">
            <h2 className="text-2xl lg:text-3xl font-bold tracking-tight text-primary">Company Story</h2>
            <p className="text-xs text-neutral-dark/70 font-light leading-relaxed">
              At **POULO**, we are dedicated to transforming the textile industry through advanced weaving technology, innovative engineering, and reliable machinery solutions. As a trusted manufacturer and supplier of high-performance Airjet and Waterjet Loom Machines, we empower textile manufacturers to achieve greater productivity, precision, fabric consistency, and operational excellence.
            </p>
            <p className="text-xs text-neutral-dark/70 font-light leading-relaxed">
              With a strong commitment to quality and continuous innovation, POULO designs machinery that meets the evolving needs of modern textile production. Our machines are engineered for high-speed performance, energy efficiency, low maintenance, and long-term durability, helping businesses maximize output while maintaining superior fabric quality standards.
            </p>
            <p className="text-xs text-neutral-dark/70 font-light leading-relaxed">
              Driven by excellence and inspired by the future of textiles, POULO continues to set new benchmarks in performance, reliability, and customer satisfaction.
            </p>
          </motion.div>

          <motion.div {...fadeInUp} className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-xl border border-neutral-mid/30">
            <img 
              src={aboutImg} 
              alt="Poulo Air Jet Loom Assembly" 
              className="w-full h-full object-cover" 
            />
          </motion.div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-neutral-light border-y border-neutral-mid/30">
        <div className="layout-container grid grid-cols-1 md:grid-cols-2 gap-10">
          <motion.div {...fadeInUp} className="bg-white p-8 rounded-xl border border-neutral-mid/40 space-y-4">
            <div className="w-12 h-12 bg-secondary/15 text-secondary rounded-lg flex items-center justify-center">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-primary">Our Vision</h3>
            <p className="text-xs text-neutral-dark/70 font-light leading-relaxed">
              To be the global benchmark in weaving machinery engineering, setting new milestones in high-speed capability, sustainable energy consumption, and structural durability that defines the future of automated textile manufacturing.
            </p>
          </motion.div>

          <motion.div {...fadeInUp} className="bg-white p-8 rounded-xl border border-neutral-mid/40 space-y-4">
            <div className="w-12 h-12 bg-accent/15 text-primary rounded-lg flex items-center justify-center">
              <Target className="w-6 h-6 text-accent" />
            </div>
            <h3 className="text-xl font-bold text-primary">Our Mission</h3>
            <p className="text-xs text-neutral-dark/70 font-light leading-relaxed">
              To empower textile manufacturing mills globally by supplying highly reliable, high-performance machinery. We commit to continuous R&D improvements and close support networks, reducing production downtime and operational costs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Manufacturing & Partners */}
      <section className="py-20 bg-white">
        <div className="layout-container">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <h2 className="text-2xl lg:text-3xl font-bold text-primary">Manufacturing Capabilities & Quality Controls</h2>
            <p className="text-xs text-neutral-dark/60 font-light">
              We maintain close hardware integrations with international technical leaders to ensure each machinery component exceeds industrial load limits.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <motion.div
                key={i}
                {...fadeInUp}
                className="p-6 bg-neutral-light rounded-xl border border-neutral-mid/30 space-y-3 text-center"
              >
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto">
                  <v.icon className="w-6 h-6" />
                </div>
                <h4 className="text-base font-bold text-primary">{v.title}</h4>
                <p className="text-2xs text-neutral-dark/70 font-light leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Infrastructure & Certifications */}
      <section className="py-20 bg-neutral-light border-t border-neutral-mid/30">
        <div className="layout-container grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div {...fadeInUp} className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-xl border border-neutral-mid/30">
            <img 
              src={certImg} 
              alt="Poulo Certifications & Factory HQ" 
              className="w-full h-full object-cover" 
            />
          </motion.div>

          <motion.div {...fadeInUp} className="space-y-6">
            <h2 className="text-2xl lg:text-3xl font-bold tracking-tight text-primary">Certifications & Recognition</h2>
            <p className="text-xs text-neutral-dark/70 font-light leading-relaxed">
              These certifications represent the company's excellence in innovation, advanced technology, software development, and high-quality textile machinery manufacturing. They reflect strong R&D capabilities, industrial expertise, and commitment to technological advancement and quality standards.
            </p>
            <div className="space-y-4">
              <div className="flex items-start">
                <Landmark className="w-5 h-5 text-secondary flex-shrink-0 mr-3 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-neutral-dark">Qingdao Specialized and Sophisticated SME</h4>
                  <p className="text-2xs text-neutral-dark/60 font-light mt-1">Recognized by the municipal department for specialized industrial machinery engineering and software development.</p>
                </div>
              </div>

              <div className="flex items-start">
                <ShieldCheck className="w-5 h-5 text-secondary flex-shrink-0 mr-3 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-neutral-dark">High-Tech Enterprise Certificate</h4>
                  <p className="text-2xs text-neutral-dark/60 font-light mt-1">Certified for advanced control algorithms and automated weft-insertion machinery patents.</p>
                </div>
              </div>

              <div className="flex items-start">
                <Wrench className="w-5 h-5 text-secondary flex-shrink-0 mr-3 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-neutral-dark">Software Copyright Registrations</h4>
                  <p className="text-2xs text-neutral-dark/60 font-light mt-1">Multiple software copyrights for electronic control unit (ECU) synchronizations and loom telemetry screen controllers.</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Leadership & Engineering Team */}
      <section className="py-20 bg-white">
        <div className="layout-container">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <h2 className="text-2xl lg:text-3xl font-bold text-primary">Our Leadership & Engineering Team</h2>
            <p className="text-xs text-neutral-dark/60 font-light">
              Led by veteran textile machinery experts and senior control system programmers dedicated to manufacturing excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: 'Chen Jinshu', role: 'Chief Executive Officer', dept: 'Operations & Strategy' },
              { name: 'Dr. Zhang Wei', role: 'Director of R&D', dept: 'Fluid & Mechanical Engineering' },
              { name: 'Sarah Qiu', role: 'Head of Quality Assurance', dept: 'Loom Stress Testing' },
              { name: 'Mark Zhao', role: 'Global Sales Director', dept: 'Customer Success & Support' }
            ].map((member, i) => (
              <motion.div
                key={i}
                {...fadeInUp}
                className="p-6 bg-neutral-light rounded-xl border border-neutral-mid/30 text-center"
              >
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-accent">
                  <span className="text-lg font-bold text-primary">{member.name.split(' ').pop().charAt(0)}</span>
                </div>
                <h4 className="text-sm font-bold text-neutral-dark">{member.name}</h4>
                <p className="text-3xs uppercase tracking-wider text-secondary font-semibold mt-1">{member.role}</p>
                <p className="text-2xs text-neutral-dark/50 font-light mt-1">{member.dept}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
