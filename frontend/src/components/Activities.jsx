import { useRef, useState, useEffect } from 'react';
import { Award, BookOpen, Heart, GraduationCap, ChevronLeft, ChevronRight } from 'lucide-react';

function ActivityCard({ act }) {
  const imgScrollRef = useRef(null);
  const [activeDot, setActiveDot] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!act.images || act.images.length <= 1 || isHovered) return;

    const interval = setInterval(() => {
      const { current } = imgScrollRef;
      if (current) {
        const maxScrollLeft = current.scrollWidth - current.clientWidth;
        if (current.scrollLeft >= maxScrollLeft - 10) {
          current.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          current.scrollBy({ left: current.clientWidth, behavior: 'smooth' });
        }
      }
    }, 3800); // Cycle inner images every 3.8s

    return () => clearInterval(interval);
  }, [act.images, isHovered]);

  const handleScroll = () => {
    const { current } = imgScrollRef;
    if (current) {
      const index = Math.round(current.scrollLeft / current.clientWidth);
      setActiveDot(index);
    }
  };

  return (
    <div
      className="glass-panel shrink-0 w-[290px] sm:w-[350px] md:w-[380px] snap-center rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between text-left group"
    >
      {/* Image section with horizontal scroll */}
      <div 
        className="h-52 overflow-hidden relative bg-gray-150 dark:bg-gray-800"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={() => setIsHovered(true)}
        onTouchEnd={() => setIsHovered(false)}
      >
        <div
          ref={imgScrollRef}
          onScroll={handleScroll}
          className="flex overflow-x-auto w-full h-full snap-x snap-mandatory scroll-smooth no-scrollbar"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {act.images.map((img, idx) => (
            <div key={img} className="shrink-0 w-full h-full snap-center relative overflow-hidden">
              <img
                src={`${import.meta.env.BASE_URL}${img.startsWith('/') ? img.slice(1) : img}`}
                alt={`${act.title} ${idx + 1}`}
                className={`w-full h-full object-cover ${act.position || 'object-center'} group-hover:scale-105 transition-transform duration-500 ease-out`}
                loading="lazy"
              />
            </div>
          ))}
        </div>

        {/* Badge overlay */}
        <div className="absolute top-4 left-4 z-20 pointer-events-none">
          <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full backdrop-blur-md ${act.badgeClass}`}>
            {act.badge}
          </span>
        </div>

        {/* Navigation pagination dots */}
        {act.images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex space-x-1.5 z-20 bg-black/40 backdrop-blur-md px-2.5 py-1.5 rounded-full">
            {act.images.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  const { current } = imgScrollRef;
                  if (current) {
                    current.scrollTo({ left: idx * current.clientWidth, behavior: 'smooth' });
                  }
                }}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeDot ? 'bg-white w-3' : 'bg-white/50 hover:bg-white/80'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Content section */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div className="space-y-3">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 rounded-xl bg-gray-50 dark:bg-gray-850 shadow-sm border border-gray-100 dark:border-gray-800 shrink-0">
              {act.icon}
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white group-hover:text-primary transition-colors leading-tight">
              {act.title}
            </h3>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed pt-1">
            {act.description}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Activities() {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    const { current } = scrollRef;
    if (current) {
      const cardWidth = current.querySelector('.glass-panel')?.offsetWidth || 350;
      const gap = 24;
      const scrollAmount = cardWidth + gap;
      current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const activities = [
    {
      id: 1,
      images: ['/hackathon.jpg', '/hackathon2.jpg'],
      position: 'object-top',
      title: 'Hackathons & Innovation',
      badge: 'Innovation',
      badgeClass: 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20',
      icon: <Award className="text-emerald-500" size={20} />,
      description: 'Collaborating in intense coding environments to prototype solutions for complex problems. Experience in rapid full-stack development, API integration, and presenting high-impact solutions to technical panels.'
    },
    {
      id: 2,
      images: ['/seminar.jpg'],
      position: 'object-center',
      title: 'Seminars & Tech Talks',
      badge: 'Knowledge',
      badgeClass: 'bg-indigo-500/10 text-indigo-500 border border-indigo-500/20',
      icon: <BookOpen className="text-indigo-500" size={20} />,
      description: 'Engaging in technical seminars and developer conferences to stay ahead of industry standards. Focus on subjects like cloud automation, edge computing models, and AI systems architecture.'
    },
    {
      id: 3,
      images: ['/almamatters.jpg', '/almamatters2.jpg'],
      position: 'object-center',
      title: 'Alma Mater & Campus Life',
      badge: 'Academic',
      badgeClass: 'bg-blue-500/10 text-blue-500 border border-blue-500/20',
      icon: <GraduationCap className="text-blue-500" size={20} />,
      description: 'Deeply engaged in academic programs and campus events at ITER (SOA) University. Collaborating with faculty and student peers to support technical orientations and academic excellence.'
    },
    {
      id: 4,
      images: ['/social-service.jpg'],
      position: 'object-center',
      title: 'Social Service & Impact',
      badge: 'Community',
      badgeClass: 'bg-rose-500/10 text-rose-500 border border-rose-500/20',
      icon: <Heart className="text-rose-500" size={20} />,
      description: 'Dedicated to community welfare and social responsibility. Actively participating in community drives, supporting educational initiatives, and organizing outreach projects to create local social impact.'
    }
  ];

  return (
    <section id="activities" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-gray-100 dark:border-gray-900">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
          Activities & Impact
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          A look into my hands-on engagement in collaborative builds, continuous learning, and community volunteering.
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

        {/* Horizontal Slider of Activities */}
        <div 
          ref={scrollRef}
          className="flex overflow-x-auto gap-6 sm:gap-8 pb-8 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 snap-x snap-mandatory scroll-smooth no-scrollbar"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {activities.map((act) => (
            <ActivityCard key={act.id} act={act} />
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
