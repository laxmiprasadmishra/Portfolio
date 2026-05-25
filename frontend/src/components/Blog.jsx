import { useRef } from 'react';
import { blogData } from '../data/blogData';
import { Clock, Calendar, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Blog() {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    const { current } = scrollRef;
    if (current) {
      const scrollAmount = 340; // Approx card width + gap
      current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="blog" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-gray-100 dark:border-gray-900">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
          Technical Writing & Blog
        </h2>
        <p className="text-gray-650 dark:text-gray-400">
          Insights on systems design, web architecture, and clean code optimization.
        </p>
      </div>

      {/* Flanked Scroll Slider */}
      <div className="relative group/carousel">
        {/* Left Arrow */}
        <button 
          onClick={() => scroll('left')}
          className="absolute -left-6 top-1/2 -translate-y-1/2 z-20 bg-white/90 dark:bg-dark-surface/90 hover:bg-primary hover:text-white dark:hover:bg-primary text-gray-700 dark:text-gray-300 p-3 rounded-full shadow-lg border border-gray-150 dark:border-gray-800 transition-all opacity-0 group-hover/carousel:opacity-100 focus:opacity-100 hidden md:flex items-center justify-center cursor-pointer"
          aria-label="Scroll left"
        >
          <ChevronLeft size={20} />
        </button>

        {/* Horizontal Slider of Blog Posts */}
        <div 
          ref={scrollRef}
          className="flex overflow-x-auto gap-6 sm:gap-8 pb-8 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 snap-x snap-mandatory scroll-smooth no-scrollbar"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {blogData.map((post) => (
            <a
              key={post.id}
              href={post.link}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel shrink-0 w-[290px] sm:w-[350px] md:w-[380px] snap-center rounded-2xl p-6 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between text-left group block"
            >
              <div>
                {/* Meta details */}
                <div className="flex items-center space-x-4 text-xs text-gray-550 dark:text-gray-450 mb-3">
                  <span className="flex items-center space-x-1">
                    <Calendar size={13} />
                    <span>{post.date}</span>
                  </span>
                  <span className="flex items-center space-x-1">
                    <Clock size={13} />
                    <span>{post.readTime}</span>
                  </span>
                </div>

                {/* Title & Excerpt */}
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-primary transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3 leading-relaxed mb-6">
                  {post.excerpt}
                </p>
              </div>

              {/* Read action */}
              <div className="border-t border-gray-100 dark:border-gray-850 pt-4 flex justify-between items-center text-xs text-gray-550 dark:text-gray-450">
                <span className="flex flex-wrap gap-1.5">
                  {post.tags.slice(0, 2).map((t) => (
                    <span key={t} className="px-2 py-0.5 rounded bg-primary/10 text-primary font-semibold text-[10px] uppercase">
                      {t}
                    </span>
                  ))}
                </span>
                <span className="font-semibold text-primary group-hover:translate-x-1 transition-transform flex items-center space-x-1">
                  <span>Read Article</span>
                  <ArrowRight size={13} />
                </span>
              </div>
            </a>
          ))}
        </div>

        {/* Right Arrow */}
        <button 
          onClick={() => scroll('right')}
          className="absolute -right-6 top-1/2 -translate-y-1/2 z-20 bg-white/90 dark:bg-dark-surface/90 hover:bg-primary hover:text-white dark:hover:bg-primary text-gray-700 dark:text-gray-300 p-3 rounded-full shadow-lg border border-gray-150 dark:border-gray-800 transition-all opacity-0 group-hover/carousel:opacity-100 focus:opacity-100 hidden md:flex items-center justify-center cursor-pointer"
          aria-label="Scroll right"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </section>
  );
}
