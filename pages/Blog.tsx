
import React from 'react';

const posts = [
  { id: '1', date: 'Oct 12, 2024', title: 'Why Minimal Design Wins in E-commerce', excerpt: 'The psychology behind high-end conversion rates and negative space.' },
  { id: '2', date: 'Sep 28, 2024', title: 'Shopify OS 2.0: Deep Customization Guide', excerpt: 'Leveraging metaobjects and blocks to build unique shopping experiences.' },
  { id: '3', date: 'Aug 15, 2024', title: 'Future Proofing Your Online Store', excerpt: 'Building for scalability and internationalization in the modern web.' },
];

const Blog: React.FC = () => {
  return (
    <div className="min-h-screen pt-32 md:pt-48 pb-16 md:pb-32 px-6 md:px-12 bg-white">
      <div className="max-w-[1000px] mx-auto">
        <header className="mb-16 md:mb-24">
          <h2 className="text-[11px] md:text-[13px] uppercase tracking-[0.3em] text-[#7B7B7B] mb-6 md:mb-8 font-light">Insights</h2>
          <h1 className="text-5xl md:text-7xl font-light text-[#222222]">Journal.</h1>
        </header>

        <div className="space-y-20 md:space-y-32">
          {posts.map((post) => (
            <article key={post.id} className="group cursor-pointer max-w-3xl">
              <span className="text-[11px] md:text-[12px] text-[#7B7B7B] font-light italic block mb-4 md:mb-6">{post.date}</span>
              <h2 className="text-3xl md:text-4xl font-light text-[#222222] mb-4 md:mb-6 group-hover:text-[#7B7B7B] transition-colors duration-300 leading-tight">
                {post.title}
              </h2>
              <p className="text-lg md:text-xl text-[#7B7B7B] font-light leading-relaxed mb-6 md:mb-8">
                {post.excerpt}
              </p>
              <div className="w-8 md:w-12 h-[1px] bg-[#222222] group-hover:w-full transition-all duration-700"></div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
