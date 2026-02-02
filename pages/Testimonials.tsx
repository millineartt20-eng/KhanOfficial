
import React, { useState } from 'react';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  rating: number;
  content: string;
}

const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
  return (
    <div className="flex items-center space-x-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-4 h-4 ${
            star <= Math.floor(rating)
              ? 'text-[#222222]'
              : star - 0.5 === rating
              ? 'text-[#222222]/60'
              : 'text-[#DEDEDE]'
          }`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="text-[11px] font-medium text-[#222222] ml-2 tabular-nums">
        {rating.toFixed(1)}
      </span>
    </div>
  );
};

const Testimonials: React.FC = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([
    {
      id: 1,
      name: 'Sarah Jenkins',
      role: 'Founder, Velour Aesthetics',
      rating: 5.0,
      content: 'Ahsan transformed our Shopify store into a luxury masterpiece. The attention to detail in the custom Liquid sections is unparalleled. Sales increased by 40% in the first month post-launch.'
    },
    {
      id: 2,
      name: 'Marcus Thorne',
      role: 'CEO, Thorne Fine Jewelry',
      rating: 4.5,
      content: 'Excellent technical knowledge. He managed to optimize our page load speeds while maintaining high-resolution visual assets. A rare talent in the Shopify ecosystem.'
    },
    {
      id: 3,
      name: 'Elena Rossi',
      role: 'Creative Director, Rossi Fashion',
      rating: 4.0,
      content: 'Clean, professional, and reliable. Ahsan understands the luxury market. The migration process was smooth, and the new UI is exactly what our brand needed.'
    },
    {
      id: 4,
      name: 'David Chen',
      role: 'Founder, TechGadget Global',
      rating: 5.0,
      content: "The best Shopify expert I've worked with. Period. He doesn't just build stores; he builds high-converting business assets. Exceptional communication throughout."
    },
    {
      id: 5,
      name: 'Julianne Smyth',
      role: 'Owner, Smyth & Co Boutique',
      rating: 4.8,
      content: 'Bespoke features that actually work. Our custom subscription model was integrated flawlessly. The post-launch support has been outstanding.'
    }
  ]);

  const [formData, setFormData] = useState({
    name: '',
    role: '',
    rating: '5',
    content: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newTestimonial: Testimonial = {
      id: Date.now(),
      name: formData.name,
      role: formData.role,
      rating: parseFloat(formData.rating),
      content: formData.content
    };
    setTestimonials([newTestimonial, ...testimonials]);
    setFormData({ name: '', role: '', rating: '5', content: '' });
  };

  return (
    <div className="min-h-screen pt-32 md:pt-48 pb-20 md:pb-40 px-6 md:px-12 bg-white">
      <div className="max-w-[1440px] mx-auto">
        
        {/* Header Section */}
        <header className="flex flex-col md:flex-row md:justify-between md:items-end mb-20 md:mb-32 gap-8">
          <div className="max-w-3xl">
            <h2 className="text-[11px] md:text-[13px] uppercase tracking-[0.4em] text-[#7B7B7B] mb-6 md:mb-8 font-light italic">
              03 — Validation
            </h2>
            <h1 className="text-5xl md:text-8xl font-light text-[#222222] tracking-tighter leading-none mb-6">
              Client Stories.
            </h1>
            <div className="w-16 h-[1px] bg-[#222222] opacity-20"></div>
          </div>
          <div className="max-w-xs">
            <p className="text-[#7B7B7B] text-left md:text-right font-light text-base md:text-lg leading-relaxed italic">
              "Excellence is not an act, but a habit." — Building high-trust relationships through performance.
            </p>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          
          {/* Testimonials List */}
          <div className="lg:col-span-7 space-y-16 md:space-y-24">
            {testimonials.map((item) => (
              <article key={item.id} className="group border-b border-[#F0F0F0] pb-12 md:pb-16 last:border-0">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-8">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-light text-[#222222] mb-1">{item.name}</h3>
                    <p className="text-[11px] md:text-[12px] uppercase tracking-[0.2em] text-[#7B7B7B] font-light italic">
                      {item.role}
                    </p>
                  </div>
                  <StarRating rating={item.rating} />
                </div>
                <blockquote className="text-lg md:text-2xl font-light text-[#7B7B7B] leading-snug group-hover:text-[#222222] transition-colors duration-500 italic max-w-2xl">
                  "{item.content}"
                </blockquote>
              </article>
            ))}
          </div>

          {/* Submission Form */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-40 bg-[#F8F8F8] p-8 md:p-12 lg:p-16 border border-[#E5E5E5]">
              <h2 className="text-[11px] md:text-[13px] uppercase tracking-[0.3em] text-[#222222] mb-8 font-medium">Submit your story</h2>
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-[#7B7B7B] font-light">Full Name</label>
                  <input 
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="Ex. Jane Rossi"
                    required
                    className="w-full bg-transparent border-b border-[#DEDEDE] py-3 text-lg font-light outline-none focus:border-[#222222] transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-[#7B7B7B] font-light">Company / Role</label>
                  <input 
                    type="text" 
                    value={formData.role}
                    onChange={(e) => setFormData({...formData, role: e.target.value})}
                    placeholder="Ex. CEO at Brand"
                    required
                    className="w-full bg-transparent border-b border-[#DEDEDE] py-3 text-lg font-light outline-none focus:border-[#222222] transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-[#7B7B7B] font-light">Rating</label>
                  <select 
                    value={formData.rating}
                    onChange={(e) => setFormData({...formData, rating: e.target.value})}
                    className="w-full bg-transparent border-b border-[#DEDEDE] py-3 text-lg font-light outline-none focus:border-[#222222] transition-colors cursor-pointer"
                  >
                    <option value="5">5.0 — Exceptional</option>
                    <option value="4.5">4.5 — Outstanding</option>
                    <option value="4">4.0 — Great Experience</option>
                    <option value="3.5">3.5 — Good</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-[#7B7B7B] font-light">Your Experience</label>
                  <textarea 
                    rows={4}
                    value={formData.content}
                    onChange={(e) => setFormData({...formData, content: e.target.value})}
                    placeholder="Tell us about the project..."
                    required
                    className="w-full bg-transparent border-b border-[#DEDEDE] py-3 text-lg font-light outline-none focus:border-[#222222] transition-colors resize-none"
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full py-5 bg-[#222222] text-white uppercase tracking-[0.3em] text-[11px] font-medium hover:bg-[#333333] transition-all active:scale-[0.98] shadow-lg"
                >
                  Share Testimonial
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Testimonials;
