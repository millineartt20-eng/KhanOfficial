
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="min-h-screen pt-32 md:pt-60 pb-20 md:pb-40 px-6 md:px-12 bg-white selection:bg-[#222222] selection:text-white">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-start">
          
          <div className="lg:sticky lg:top-48 space-y-6 md:space-y-10">
            <h2 className="text-[10px] md:text-[12px] uppercase tracking-[0.4em] text-[#7B7B7B] font-medium">01 — Origins</h2>
            <h1 className="text-4xl md:text-7xl font-light leading-[1.1] text-[#222222] tracking-tighter">
              The Shopify <br className="hidden md:block"/> Architect.
            </h1>
            <div className="w-16 md:w-24 h-[1px] bg-[#222222] opacity-20"></div>
          </div>
          
          <div className="space-y-12 md:space-y-20">
            <div className="space-y-8 md:space-y-10">
              <p className="text-xl md:text-3xl font-light text-[#7B7B7B] leading-tight tracking-tight">
                My name is Ahsan Khan. I am a Shopify Store Expert with 4+ years of experience specializing in building high-converting, scalable Shopify stores.
              </p>
              <div className="space-y-6 md:space-y-8 text-[#222222] font-light leading-relaxed text-base md:text-xl">
                <p>
                  In an era where every pixel counts, I bridge the gap between aesthetic excellence and technical performance. My philosophy is simple: a store shouldn't just look luxury; it must convert with surgical efficiency.
                </p>
                <p>
                  From boutique fashion labels to tech-heavy enterprise solutions, I help brands migrate, scale, and dominate the Shopify ecosystem. My expertise lies in Liquid customization and creating bespoke shopping journeys that leave a lasting impression.
                </p>
              </div>
            </div>

            <div className="pt-16 md:pt-24 border-t border-[#F0F0F0]">
              <h3 className="text-[10px] md:text-[12px] uppercase tracking-[0.3em] text-[#7B7B7B] mb-12 font-medium">Select Experience</h3>
              <div className="space-y-12 md:space-y-16">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-4 group">
                  <div>
                    <h4 className="text-xl md:text-2xl font-light text-[#222222] group-hover:pl-2 transition-all duration-300">Senior Shopify Consultant</h4>
                    <p className="text-[#7B7B7B] font-light text-sm md:text-base mt-1">Strategic Growth & Performance Dev</p>
                  </div>
                  <span className="text-[#7B7B7B] font-light italic text-[12px] md:text-[14px] tabular-nums">2022 — Present</span>
                </div>
                
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-4 group">
                  <div>
                    <h4 className="text-xl md:text-2xl font-light text-[#222222] group-hover:pl-2 transition-all duration-300">E-commerce Architect</h4>
                    <p className="text-[#7B7B7B] font-light text-sm md:text-base mt-1">Custom Theme & UX Engineering</p>
                  </div>
                  <span className="text-[#7B7B7B] font-light italic text-[12px] md:text-[14px] tabular-nums">2020 — 2022</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
