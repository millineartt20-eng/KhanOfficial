
import React from 'react';
import { Link } from 'react-router-dom';

const services = [
  {
    title: "Store Development",
    desc: "Complete setup from ideation to launch. Specializing in high-performance free and premium Shopify themes customized for your brand DNA.",
    tags: ["High Velocity", "Premium Themes"]
  },
  {
    title: "Theme Customization",
    desc: "Deep Liquid code modification to break the constraints of standard templates. Bespoke features tailored to your specific business logic.",
    tags: ["Liquid Code", "Section Builder"]
  },
  {
    title: "Performance SEO",
    desc: "A performance-first approach to search engine visibility. Fast loading times and semantic HTML structures that Google rewards.",
    tags: ["CWV", "Structural Data"]
  }
];

const Services: React.FC = () => {
  return (
    <div className="min-h-screen pt-32 md:pt-48 pb-20 md:pb-40 px-6 md:px-12 bg-[#F8F8F8]">
      <div className="max-w-[1200px] mx-auto">
        <header className="mb-16 md:mb-32">
          <h2 className="text-[10px] md:text-[12px] uppercase tracking-[0.4em] text-[#7B7B7B] mb-6 md:mb-8 font-medium">02 — Capabilities</h2>
          <h1 className="text-5xl md:text-8xl font-light text-[#222222] tracking-tighter leading-none">High-performance <br className="hidden md:block"/> solutions.</h1>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#DEDEDE] border border-[#DEDEDE] shadow-sm overflow-hidden rounded-[2px]">
          {services.map((service, idx) => (
            <div key={idx} className="bg-white p-8 md:p-16 hover:bg-[#FAFAFA] transition-all duration-500 group flex flex-col h-full">
              <div className="flex justify-between items-start mb-12 md:mb-16">
                <span className="text-3xl md:text-5xl font-extralight text-[#7B7B7B]/30 group-hover:text-[#222222] transition-colors tabular-nums">0{idx + 1}</span>
                <div className="flex flex-wrap justify-end gap-1.5 md:gap-2">
                  {service.tags.map(tag => (
                    <span key={tag} className="text-[8px] md:text-[10px] uppercase tracking-[0.15em] px-2.5 py-1.5 border border-[#F0F0F0] text-[#7B7B7B] font-light bg-white">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              
              <h3 className="text-2xl md:text-4xl font-light mb-6 text-[#222222] tracking-tight">{service.title}</h3>
              <p className="text-[#7B7B7B] font-light leading-relaxed text-base md:text-xl mb-12 flex-grow">
                {service.desc}
              </p>
              
              <div className="mt-auto">
                <Link to="/contact" className="text-[10px] md:text-[12px] uppercase tracking-[0.3em] text-[#222222] font-semibold flex items-center group/btn inline-flex">
                  <span className="border-b border-[#222222] pb-1 transition-all group-hover/btn:pr-4">Inquire Service</span>
                  <span className="transition-all duration-300 opacity-0 group-hover/btn:opacity-100 ml-[-10px] group-hover/btn:ml-2">→</span>
                </Link>
              </div>
            </div>
          ))}
          {/* Filler for empty grid slot to match background and remove blank gray box */}
          {services.length % 2 !== 0 && (
            <div className="bg-white hidden md:block h-full w-full"></div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Services;
