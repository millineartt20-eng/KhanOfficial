
import React from 'react';

const Contact: React.FC = () => {
  const socialLinks = [
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/ahsan-khan-b7aa8b3a5/' },
    { name: 'Instagram', url: 'https://www.instagram.com/millineartt20/' },
    { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61587059204963' },
    { name: 'Twitter', url: 'https://x.com/AhsanKhan_0_' },
    { name: 'TikTok', url: 'https://www.tiktok.com/@shopifypro929?_r=1&_t=ZN-93YcB68OTvK' }
  ];

  return (
    <div className="min-h-screen pt-32 md:pt-48 pb-16 md:pb-32 px-6 md:px-12 bg-[#F8F8F8]">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
        
        <div className="flex flex-col justify-center">
          <h2 className="text-[11px] md:text-[13px] uppercase tracking-[0.3em] text-[#7B7B7B] mb-6 md:mb-8 font-light">Get in touch</h2>
          <h1 className="text-5xl md:text-7xl font-light text-[#222222] mb-10 md:mb-12 tracking-tighter">Let's build something elite.</h1>
          
          <div className="space-y-12 mt-8">
            <div>
              <p className="text-[10px] md:text-[11px] uppercase tracking-widest text-[#7B7B7B] mb-4 font-light">Direct Contact</p>
              <a href="mailto:businessyt256@gmail.com" className="text-xl md:text-3xl font-light text-[#222222] border-b border-[#222222] pb-1 hover:opacity-50 transition-all duration-300">
                businessyt256@gmail.com
              </a>
            </div>
            
            <div>
              <p className="text-[10px] md:text-[11px] uppercase tracking-widest text-[#7B7B7B] mb-6 font-light">Digital Presence</p>
              <div className="flex flex-wrap gap-x-8 gap-y-4">
                {socialLinks.map((social) => (
                  <a 
                    key={social.name}
                    href={social.url} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[12px] md:text-[14px] uppercase tracking-widest text-[#222222] hover:text-[#7B7B7B] transition-all duration-300 font-medium"
                  >
                    {social.name}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[10px] md:text-[11px] uppercase tracking-widest text-[#7B7B7B] mb-2 font-light">Availability</p>
              <p className="text-xl md:text-2xl font-light text-[#222222]">Open for Q4 projects</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-8 md:p-12 lg:p-20 border border-[#E5E5E5] shadow-sm">
          <form 
            action="https://formspree.io/f/xlglgknj" 
            method="POST"
            className="space-y-10 md:space-y-12"
          >
            <div className="space-y-2">
              <label className="text-[10px] md:text-[11px] uppercase tracking-widest text-[#7B7B7B] font-light">Full Name</label>
              <input 
                name="name"
                type="text" 
                placeholder="Ex. Jane Doe"
                required
                className="w-full bg-transparent border-b border-[#E5E5E5] py-3 md:py-4 text-lg md:text-xl font-light outline-none focus:border-[#222222] transition-colors"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] md:text-[11px] uppercase tracking-widest text-[#7B7B7B] font-light">Email Address</label>
              <input 
                name="email"
                type="email" 
                placeholder="Ex. jane@brand.com"
                required
                className="w-full bg-transparent border-b border-[#E5E5E5] py-3 md:py-4 text-lg md:text-xl font-light outline-none focus:border-[#222222] transition-colors"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] md:text-[11px] uppercase tracking-widest text-[#7B7B7B] font-light">Project Brief</label>
              <textarea 
                name="message"
                rows={4}
                placeholder="Tell me about your vision..."
                required
                className="w-full bg-transparent border-b border-[#E5E5E5] py-3 md:py-4 text-lg md:text-xl font-light outline-none focus:border-[#222222] transition-colors resize-none"
              ></textarea>
            </div>
            <button 
              type="submit"
              className="w-full py-5 md:py-6 bg-[#222222] text-white uppercase tracking-[0.3em] text-[11px] md:text-[12px] font-medium hover:bg-[#333333] transition-all duration-300 shadow-lg active:scale-[0.98]"
            >
              Send Inquiry
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default Contact;
