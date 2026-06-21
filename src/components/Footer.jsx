import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ShieldCheck } from 'lucide-react';
import inovanceImg from '../assets/images/inovance.png';
import bintianImg from '../assets/images/BINTIAN.png';
import niupaiImg from '../assets/images/NIUPAI.png';
import nachiImg from '../assets/images/NACHI.png';
import skfImg from '../assets/images/SKF.png';
import nidecImg from '../assets/images/Nidec.png';
import xinliaoImg from '../assets/images/XINLIAD.png';
import sanheImg from '../assets/images/SANHE JIXIE.png';
import companyFooterLogo from '../assets/images/company_footer_logo.png';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-neutral-dark text-white/80 pt-16 pb-8 border-t border-white/5">
      <div className="layout-container grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
        {/* Brand Column */}
        <div className="space-y-4 md:col-span-1">
          {/* Brand Logo - Image */}
          <Link to="/" className="inline-block group mb-4">
            <img 
              src={companyFooterLogo} 
              alt="Poulo Machinery Footer Logo" 
              className="h-20 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </Link>
          <p className="text-xs text-white/60 leading-relaxed font-light">
            Empowering textile manufacturers worldwide with high-speed performance, energy-efficient Airjet and Waterjet Loom Machines.
          </p>
          <div className="flex space-x-3 pt-2">
            <a 
              href="https://facebook.com/poulomachinery" 
              target="_blank" 
              rel="noreferrer" 
              className="p-2 bg-white/5 rounded-full hover:bg-secondary hover:text-white transition-colors duration-200"
              aria-label="Facebook Link"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a 
              href="https://instagram.com/poulomachinery" 
              target="_blank" 
              rel="noreferrer" 
              className="p-2 bg-white/5 rounded-full hover:bg-secondary hover:text-white transition-colors duration-200"
              aria-label="Instagram Link"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
          </div>
        </div>

        {/* Quick Links Column */}
        <div className="space-y-4">
          <h4 className="text-sm font-semibold tracking-wider uppercase text-white">Quick Links</h4>
          <ul className="space-y-2 text-xs">
            <li><Link to="/" className="hover:text-secondary transition-colors">Home</Link></li>
            <li><Link to="/products" className="hover:text-secondary transition-colors">Our Weaving Machinery</Link></li>
            <li><Link to="/about" className="hover:text-secondary transition-colors">About Us</Link></li>
            <li><Link to="/industries" className="hover:text-secondary transition-colors">Industries Served</Link></li>
            <li><Link to="/gallery" className="hover:text-secondary transition-colors">Media Gallery</Link></li>
            <li><Link to="/contact" className="hover:text-secondary transition-colors">Contact & Support</Link></li>
          </ul>
        </div>

        {/* Technical Partners & Credentials */}
        <div className="space-y-4">
          <h4 className="text-sm font-semibold tracking-wider uppercase text-white">Associate Partners</h4>
          <div className="grid grid-cols-2 gap-2">
            {[
              { name: "NIUPAI", src: niupaiImg },
              { name: "BINTIAN", src: bintianImg },
              { name: "INOVANCE", src: inovanceImg },
              { name: "SKF", src: skfImg },
              { name: "NACHI", src: nachiImg },
              { name: "NIDEC", src: nidecImg },
              { name: "XINLIAO", src: xinliaoImg },
              { name: "SANHE", src: sanheImg }
            ].map((partner, index) => (
              <div key={index} className="bg-white rounded overflow-hidden flex items-center justify-center hover:scale-105 transition-transform h-12 shadow-inner p-1">
                <img 
                  src={partner.src} 
                  alt={`${partner.name} Logo`} 
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'block';
                  }}
                />
                <span className="text-2xs font-bold text-neutral-dark hidden">{partner.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Info Column */}
        <div className="space-y-4">
          <h4 className="text-sm font-semibold tracking-wider uppercase text-white">Factory Address</h4>
          <ul className="space-y-3 text-xs">
            <li className="flex items-start">
              <MapPin className="w-4 h-4 mr-2 text-secondary flex-shrink-0 mt-0.5" />
              <span>
                
                7 & 12 Keshav Textile Ind. Estate, Kareli, Sayan,<br />
                Olpad, Surat, Gujarat, India, 394130.
              </span>
            </li>
            <li className="flex items-center">
              <Phone className="w-4 h-4 mr-2 text-secondary" />
              <span>+91 81 41 722 722</span>
            </li>
            <li className="flex items-center">
              <Mail className="w-4 h-4 mr-2 text-secondary" />
              <span>poulomachinery@gmail.com</span>
            </li>
            <li className="flex items-center text-accent">
              <ShieldCheck className="w-4 h-4 mr-2 text-accent" />
              <span className="font-semibold text-2xs">High-Tech Enterprise Certified</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="pt-8 text-center text-2xs text-white/40">
        <div className="layout-container flex items-center justify-center gap-4">
          <p>© {currentYear} Poulo Machinery (Qingdao Jinxinhejia Machinery Co., Ltd.). All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
