import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import InquiryModal from './components/InquiryModal';

// Pages
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import About from './pages/About';
import Industries from './pages/Industries';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';

// ScrollToTop Helper to reset scroll position on page transition
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState('');

  const handleInquire = (productName) => {
    setSelectedProduct(productName || '');
    setIsInquiryOpen(true);
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="flex flex-col min-h-screen bg-neutral-light font-sans antialiased text-neutral-dark">
        {/* Layout Navigation */}
        <Navbar />

        {/* Route Pages Container */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home onInquire={handleInquire} />} />
            <Route path="/products" element={<Products onInquire={handleInquire} />} />
            <Route path="/products/:id" element={<ProductDetails onInquire={handleInquire} />} />
            <Route path="/about" element={<About />} />
            <Route path="/industries" element={<Industries />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>

        {/* Global Layout Extras */}
        <Footer />

        {/* Global Machinery Inquiry Modal Popup */}
        <InquiryModal
          isOpen={isInquiryOpen}
          onClose={() => setIsInquiryOpen(false)}
          selectedProduct={selectedProduct}
        />
      </div>
    </Router>
  );
}
