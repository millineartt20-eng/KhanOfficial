
import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import Testimonials from './pages/Testimonials';
import Contact from './pages/Contact';
import Blog from './pages/Blog';

const App: React.FC = () => {
  const location = useLocation();

  // Scroll to top on route change
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const socialLinks = [
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/ahsan-khan-b7aa8b3a5/' },
    { name: 'Instagram', url: 'https://www.instagram.com/millineartt20/' },
    { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61587059204963' },
    { name: 'Twitter', url: 'https://x.com/AhsanKhan_0_' },
    { name: 'TikTok', url: 'https://www.tiktok.com/@shopifypro929?_r=1&_t=ZN-93YcB68OTvK' }
  ];

  return (
    <div className="selection:bg-[#222222] selection:text-white">
      <Navbar />
      <Sidebar />
      <main className="relative">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
      
      {/* Editorial Footer for non-home pages */}
      {location.pathname !== '/' && (
        <footer className="px-6 md:px-12 py-16 md:py-24 bg-white border-t border-[#F8F8F8]">
          <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-center space-y-12 md:space-y-0">
            <div className="flex flex-col items-center md:items-start space-y-4">
              <span className="text-[12px] font-bold uppercase tracking-[0.4em] text-[#222222]">Ahsan Khan</span>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#7B7B7B] font-light text-center md:text-left">
                © 2026 — Shopify Architect & Elite E-commerce Consultant
              </p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-8 md:gap-12">
              {socialLinks.map((social) => (
                <a 
                  key={social.name}
                  href={social.url} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] md:text-[11px] uppercase tracking-[0.2em] text-[#7B7B7B] hover:text-[#222222] transition-colors duration-300 font-medium"
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>
        </footer>
      )}
    </div>
  );
};

export default App;
