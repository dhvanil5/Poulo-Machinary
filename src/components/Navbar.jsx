import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import companyLogo from '../assets/images/company_logo.png';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        isScrolled || setIsScrolled(true);
      } else {
        !isScrolled || setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isScrolled]);

  // Close mobile menu when page changes
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'About Us', path: '/about' },
    { name: 'Industries We Serve', path: '/industries' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact Us', path: '/contact' }
  ];

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      isScrolled 
        ? 'glass shadow-md py-3' 
        : 'bg-transparent py-5'
    }`}>
      <div className="layout-container flex items-center justify-between">
        {/* Brand Logo - Image */}
        <Link to="/" className="flex items-center group">
          <img 
            src={companyLogo} 
            alt="Poulo Machinery Logo" 
            className="h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium tracking-wide transition-colors duration-200 hover:text-secondary ${
                isActive(link.path)
                  ? 'text-primary font-semibold border-b-2 border-accent pb-1'
                  : 'text-neutral-dark/80'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Inquiry Action Button */}
        <div className="hidden md:block">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-5 py-2 text-sm font-semibold text-white bg-primary rounded-lg shadow-md hover:bg-primary-light transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
          >
            Inquire Now
            <ArrowRight className="w-4 h-4 ml-1.5" />
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 md:hidden text-primary focus:outline-none"
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Sidebar Overlay/Drawer */}
      <div className={`fixed inset-0 top-[60px] z-40 bg-neutral-dark/40 backdrop-blur-sm md:hidden transition-opacity duration-300 ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`} onClick={() => setIsOpen(false)}>
        <div 
          className={`absolute top-0 right-0 w-4/5 max-w-sm h-[calc(100vh-60px)] bg-white shadow-xl p-6 flex flex-col justify-between transition-transform duration-300 ease-out ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex flex-col space-y-5">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-base font-semibold py-2 border-b border-neutral-mid/50 transition-colors ${
                  isActive(link.path) ? 'text-primary border-accent' : 'text-neutral-dark/70'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="pt-6 border-t border-neutral-mid">
            <Link
              to="/contact"
              className="w-full flex items-center justify-center py-3 font-semibold text-white bg-primary rounded-lg shadow-md hover:bg-primary-light transition-colors"
            >
              Get In Touch
              <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
