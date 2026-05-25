import { useState } from 'react';
import { blogData } from '../data/blogData';
import { Clock, Calendar, X, ArrowRight } from 'lucide-react';

export default function Blog() {
  const [activePost, setActivePost] = useState(null);

  return (
    <section id="blog" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-gray-100 dark:border-gray-900">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
          Technical Writing & Blog
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Insights on systems design, web architecture, and clean code optimization.
        </p>
      </div>

      {/* Horizontal Slider of Blog Posts */}
      <div 
        className="flex overflow-x-auto gap-6 sm:gap-8 pb-8 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 snap-x snap-mandatory scroll-smooth no-scrollbar"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {blogData.map((post) => (
          <article
            key={post.id}
            onClick={() => setActivePost(post)}
            className="glass-panel shrink-0 w-[290px] sm:w-[350px] md:w-[380px] snap-center rounded-2xl p-6 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between text-left group"
          >
            <div>
              {/* Meta details */}
              <div className="flex items-center space-x-4 text-xs text-gray-555 dark:text-gray-450 mb-3">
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
              <p className="text-sm text-gray-600 dark:text-gray-450 line-clamp-3 leading-relaxed mb-6">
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
          </article>
        ))}
      </div>

      {/* Blog Expansion Modal */}
      {activePost && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel max-w-3xl w-full max-h-[90vh] overflow-y-auto rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fade-in text-left">
            <button
              onClick={() => setActivePost(null)}
              className="absolute top-4 right-4 p-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full text-gray-600 dark:text-gray-400"
            >
              <X size={18} />
            </button>

            {/* Header info */}
            <div className="mb-6 border-b border-gray-150 dark:border-gray-800 pb-4">
              <div className="flex flex-wrap gap-2 mb-3">
                {activePost.tags.map((t) => (
                  <span key={t} className="px-2.5 py-0.75 rounded-md bg-primary/10 text-primary font-semibold text-[10px] uppercase">
                    {t}
                  </span>
                ))}
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white mb-4">
                {activePost.title}
              </h3>
              
              <div className="flex items-center space-x-6 text-sm text-gray-500 dark:text-gray-450">
                <span className="flex items-center space-x-1.5">
                  <Calendar size={15} />
                  <span>Published on {activePost.date}</span>
                </span>
                <span className="flex items-center space-x-1.5">
                  <Clock size={15} />
                  <span>{activePost.readTime}</span>
                </span>
              </div>
            </div>

            {/* Post Content */}
            <div className="space-y-4 text-gray-800 dark:text-gray-300 leading-relaxed text-base">
              <p className="font-semibold text-gray-900 dark:text-white text-lg">
                {activePost.excerpt}
              </p>
              
              {/* Splitting content lines to resemble paragraph formats */}
              {activePost.content.split('\n\n').map((para, index) => (
                <p key={index} className="pt-2">
                  {para}
                </p>
              ))}
            </div>

            {/* Modal Footer */}
            <div className="mt-8 pt-4 border-t border-gray-150 dark:border-gray-800 flex justify-end">
              <button
                onClick={() => setActivePost(null)}
                className="px-6 py-2.5 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 font-semibold rounded-xl transition-colors duration-200"
              >
                Close Article
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
