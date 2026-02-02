
import React from 'react';

const projects = [
  { 
    title: 'Diamond Store Demo', 
    url: 'https://diamon-store-demo.myshopify.com/password', 
    password: '1', 
    category: 'Luxury & Jewelry',
    img: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=1200' 
  },
  { 
    title: 'Aolie Jewelry', 
    url: 'https://qx-aolie.myshopify.com/password', 
    password: 'aolie', 
    category: 'Bespoke Jewelry',
    img: 'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?auto=format&fit=crop&q=80&w=1200' 
  },
  { 
    title: 'Lopez Jewelry', 
    url: 'https://demo-lopez.myshopify.com/', 
    password: null, 
    category: 'Fine Jewelry',
    img: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&q=80&w=1200' 
  },
  { 
    title: 'Jew Theme', 
    url: 'https://jew-theme.myshopify.com/password', 
    password: 'buddha', 
    category: 'E-commerce Theme',
    img: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&q=80&w=1200' 
  },
  { 
    title: 'Rosyz Fashion', 
    url: 'https://qx-rosyz.myshopify.com/password', 
    password: '1', 
    category: 'Boutique Fashion',
    img: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=1200' 
  },
  { 
    title: 'Dressfie', 
    url: 'https://dt-dressfie.myshopify.com/password', 
    password: '1', 
    category: 'Apparel Store',
    img: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=1200' 
  },
  { 
    title: 'Aaraa Fashion', 
    url: 'https://dt-aaraa.myshopify.com/', 
    password: 'buddha', 
    category: 'Editorial Fashion',
    img: 'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&q=80&w=1200' 
  },
  { 
    title: 'Pet Paradise', 
    url: 'https://nzndfw-04.myshopify.com/password', 
    password: '2', 
    category: 'Pet Essentials',
    img: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=1200' 
  },
  { 
    title: 'Fashion Collection', 
    url: 'https://aezy5f-1y.myshopify.com/', 
    password: '1', 
    category: 'Modern Trends',
    img: 'https://images.unsplash.com/photo-1537832816519-689ad163238b?auto=format&fit=crop&q=80&w=1200' 
  },
  { 
    title: 'Elf Mart', 
    url: 'https://elf-mart.myshopify.com/', 
    password: 'buddha', 
    category: 'General Store',
    img: 'https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?auto=format&fit=crop&q=80&w=1200' 
  },
  { 
    title: 'Flashmart', 
    url: 'https://rt-flashmart.myshopify.com/', 
    password: '1', 
    category: 'Digital Mart',
    img: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&q=80&w=1200' 
  },
];

const Portfolio: React.FC = () => {
  return (
    <div className="min-h-screen pt-32 md:pt-48 pb-16 md:pb-32 px-6 md:px-12 bg-white">
      <div className="max-w-[1440px] mx-auto">
        <header className="flex flex-col md:flex-row md:justify-between md:items-end mb-16 md:mb-24 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-[11px] md:text-[13px] uppercase tracking-[0.3em] text-[#7B7B7B] mb-6 md:mb-8 font-light">Live Demo Stores</h2>
            <h1 className="text-5xl md:text-8xl font-light text-[#222222] tracking-tighter leading-none mb-4">My portfolio.</h1>
            <div className="w-12 h-[1px] bg-[#222222] opacity-20"></div>
          </div>
          <div className="max-w-xs">
            <p className="text-[#7B7B7B] text-left md:text-right font-light italic text-sm md:text-base leading-relaxed">
              A curated selection of high-performance Shopify stores. Use the provided access keys to explore the full experience.
            </p>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16 md:gap-y-32">
          {projects.map((project, index) => (
            <a 
              key={index} 
              href={project.url} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="group block"
            >
              <div className="aspect-[16/10] bg-[#F8F8F8] overflow-hidden grayscale mb-6 md:mb-10 relative shadow-sm transition-all duration-700 group-hover:shadow-xl group-hover:grayscale-0">
                <img 
                  src={project.img} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors duration-500"></div>
                
                {/* Visual Label for Password */}
                {project.password && (
                  <div className="absolute top-4 right-4 md:top-8 md:right-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-2 group-hover:translate-y-0">
                    <div className="bg-[#222222] text-white px-4 py-2 text-[10px] uppercase tracking-[0.3em] font-medium backdrop-blur-sm">
                      Access Key: {project.password}
                    </div>
                  </div>
                )}
              </div>
              
              <div className="flex justify-between items-start gap-4">
                <div className="space-y-2">
                  <p className="text-[10px] md:text-[11px] uppercase tracking-[0.4em] text-[#7B7B7B] font-light">0{index + 1} — {project.category}</p>
                  <h3 className="text-2xl md:text-4xl font-light text-[#222222] group-hover:text-[#7B7B7B] transition-colors duration-300 tracking-tight">
                    {project.title}
                  </h3>
                  {project.password ? (
                    <p className="text-[11px] md:text-[13px] text-[#7B7B7B] font-light italic flex items-center">
                      <span className="w-4 h-[1px] bg-[#DEDEDE] mr-3"></span>
                      Password: <span className="text-[#222222] font-medium ml-1.5 uppercase tracking-widest">{project.password}</span>
                    </p>
                  ) : (
                    <p className="text-[11px] md:text-[13px] text-[#7B7B7B] font-light italic flex items-center">
                      <span className="w-4 h-[1px] bg-[#DEDEDE] mr-3"></span>
                      Public Access
                    </p>
                  )}
                </div>
                
                <div className="mt-1 transition-transform duration-500 group-hover:translate-x-2">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#222222" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="7" y1="17" x2="17" y2="7"></line>
                    <polyline points="7 7 17 7 17 17"></polyline>
                  </svg>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
