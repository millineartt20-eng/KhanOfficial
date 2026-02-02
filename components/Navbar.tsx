
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Prevent scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const links = [
    { name: 'About Me', path: '/about' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Services', path: '/services' },
    { name: 'Testimonials', path: '/testimonials' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-[100] px-6 md:px-12 py-6 md:py-10 flex items-center justify-between transition-all duration-300">
      {/* Subtle Background Blur for readability */}
      <div className="absolute inset-0 bg-white/70 backdrop-blur-md -z-10 border-b border-[#F0F0F0] md:border-transparent"></div>

      <Link to="/" className="relative z-[110] flex items-center">
        <span className="text-[14px] md:text-[16px] font-bold uppercase tracking-[0.4em] text-[#222222]">
          Ahsan Khan
        </span>
      </Link>

      {/* Desktop Links */}
      <div className="hidden md:flex items-center space-x-12">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`text-[12px] font-medium uppercase tracking-[0.2em] transition-all duration-300 ${
              location.pathname === link.path ? 'text-[#222222]' : 'text-[#7B7B7B] hover:text-[#222222]'
            }`}
          >
            {link.name}
          </Link>
        ))}
      </div>

      <div className="flex items-center space-x-4 md:space-x-8">
        <Link 
          to="/contact" 
          className="relative z-[110] text-[11px] md:text-[13px] font-medium text-[#222222] border-b border-[#222222] pb-0.5 hover:opacity-50 transition-all uppercase tracking-widest whitespace-nowrap"
        >
          Contact Us
        </Link>

        {/* Mobile Toggle Button */}
        <button 
          className="md:hidden relative z-[110] w-10 h-10 flex flex-col items-center justify-center space-y-1.5 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Menu"
        >
          <span className={`w-6 h-[1.5px] bg-[#222222] transition-all duration-300 ${isOpen ? 'rotate-45 translate-y-[4px]' : ''}`}></span>
          <span className={`w-6 h-[1.5px] bg-[#222222] transition-all duration-300 ${isOpen ? '-rotate-45 -translate-y-[4px]' : ''}`}></span>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-white z-[100] flex flex-col items-center justify-center transition-all duration-700 ease-[cubic-bezier(0.85,0,0.15,1)] md:hidden ${
          isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center space-y-10">
          {links.map((link, idx) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-3xl font-light tracking-tighter transition-all duration-500 delay-[${idx * 100}ms] ${
                location.pathname === link.path ? 'text-[#222222]' : 'text-[#7B7B7B]'
              } ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
            >
              {link.name}
            </Link>
          ))}
          <Link
             to="/contact"
             className={`mt-8 text-sm uppercase tracking-[0.3em] text-[#222222] border-b border-[#222222] transition-all duration-500 delay-500 ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
          >
            Contact Us
          </Link>
        </div>
        
        {/* Mobile menu footer decoration */}
        <div className="absolute bottom-12 text-[10px] uppercase tracking-[0.4em] text-[#7B7B7B]">
          Ahsan Khan © 2026
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
