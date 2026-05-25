import { useState, useEffect, useRef } from 'react';
import { projectsData } from '../data/projectsData';
import { ExternalLink, X, Cpu, TrendingUp, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const GithubIcon = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export default function Projects() {
  const [selectedTag, setSelectedTag] = useState('All');
  const [activeProject, setActiveProject] = useState(null);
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

  // Listen for agent-based project filtering events
  useEffect(() => {
    const handleFilterProjects = (e) => {
      if (e.detail && e.detail.tag) {
        setSelectedTag(e.detail.tag);
      }
    };
    window.addEventListener('filter-projects', handleFilterProjects);
    return () => window.removeEventListener('filter-projects', handleFilterProjects);
  }, []);

  // Curate to exactly 12 buttons (including 'All') split into 2 rows
  const topTags = [
    'All',
    'Python',
    'React',
    'TypeScript',
    'Azure',
    'SQL',
    'Machine Learning',
    'Edge AI',
    'PySpark',
    'YOLOv11',
    'Tailwind CSS',
    'Databricks'
  ];
  const half = Math.ceil(topTags.length / 2);
  const firstRowTags = topTags.slice(0, half);
  const secondRowTags = topTags.slice(half);

  const filteredProjects = selectedTag === 'All'
    ? projectsData
    : projectsData.filter(p => p.tags.includes(selectedTag));

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-gray-100 dark:border-gray-900">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
          Technical Projects
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          A showcase of systems engineering, automation pipelines, and interface architectures with measured efficiency metrics.
        </p>

        {/* Tag Filters */}
        <div className="space-y-2.5 mt-8 flex flex-col items-center">
          {/* Row 1 */}
          <div className="flex flex-wrap justify-center gap-2">
            {firstRowTags.map(tag => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 ${
                  selectedTag === tag
                    ? 'bg-primary text-white shadow-md shadow-primary/20'
                    : 'bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
          {/* Row 2 */}
          <div className="flex flex-wrap justify-center gap-2">
            {secondRowTags.map(tag => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all duration-200 ${
                  selectedTag === tag
                    ? 'bg-primary text-white shadow-md shadow-primary/20'
                    : 'bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Flanked Scroll Slider of Projects */}
      <div className="relative group/carousel">
        {/* Left Arrow */}
        <button 
          onClick={() => scroll('left')}
          className="absolute -left-6 top-1/2 -translate-y-1/2 z-20 bg-white/90 dark:bg-dark-surface/90 hover:bg-primary hover:text-white dark:hover:bg-primary text-gray-700 dark:text-gray-300 p-3 rounded-full shadow-lg border border-gray-150 dark:border-gray-800 transition-all opacity-0 group-hover/carousel:opacity-100 focus:opacity-100 hidden md:flex items-center justify-center cursor-pointer"
          aria-label="Scroll left"
        >
          <ChevronLeft size={20} />
        </button>

        {/* Scroll Container */}
        <div 
          ref={scrollRef}
          className="flex overflow-x-auto gap-6 sm:gap-8 pb-8 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 snap-x snap-mandatory scroll-smooth no-scrollbar"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {filteredProjects.map(project => (
            <div
              key={project.id}
              onClick={() => setActiveProject(project)}
              className="glass-panel shrink-0 w-[290px] sm:w-[350px] md:w-[380px] snap-center rounded-2xl p-6 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between text-left group"
            >
              <div>
                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tags.slice(0, 3).map(tag => (
                    <span key={tag} className="text-[10px] font-bold tracking-wider uppercase px-2 py-0.5 rounded bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Title & Description */}
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-3 leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>

              {/* Metrics Preview */}
              <div className="border-t border-gray-100 dark:border-gray-850 pt-4 flex justify-between items-center text-xs text-gray-550 dark:text-gray-450 font-medium">
                <span className="flex items-center space-x-1">
                  <TrendingUp size={14} className="text-primary" />
                  <span>{Object.values(project.metrics)[0]}</span>
                </span>
                <span className="text-primary group-hover:translate-x-1 transition-transform font-semibold text-xs flex items-center">
                  Read Details &rarr;
                </span>
              </div>
            </div>
          ))}
          {/* Technical Roadmap CTA Minimal Link */}
          <div
            onClick={() => {
              if (window.location.protocol === 'file:') {
                window.location.hash = '#technical';
              } else {
                window.history.pushState({}, '', '/technical');
                window.dispatchEvent(new Event('popstate'));
              }
            }}
            className="shrink-0 w-[140px] sm:w-[170px] snap-center flex flex-col items-center justify-center text-center cursor-pointer select-none group px-3 h-auto"
          >
            <div className="w-16 h-16 rounded-full bg-primary/10 dark:bg-primary/20 border-2 border-dashed border-primary/50 group-hover:border-primary group-hover:bg-primary group-hover:text-white text-primary flex items-center justify-center shadow-lg transition-all duration-300 transform group-hover:scale-110 relative">
              <Cpu size={24} className="animate-spin" style={{ animationDuration: '8s' }} />
              <span className="absolute -inset-1 rounded-full border border-dashed border-primary/30 animate-ping opacity-25 group-hover:opacity-75"></span>
            </div>
            <span className="text-xs font-bold text-gray-700 dark:text-gray-300 mt-3 group-hover:text-primary transition-colors flex items-center space-x-1 justify-center w-full">
              <span>View Roadmaps</span>
              <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </div>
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

      {/* Project Detail Modal */}
      {activeProject && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel max-w-2xl w-full max-h-[90vh] overflow-y-auto rounded-3xl p-6 sm:p-8 shadow-2xl relative animate-fade-in text-left">
            <button
              onClick={() => setActiveProject(null)}
              className="absolute top-4 right-4 p-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full text-gray-600 dark:text-gray-400"
            >
              <X size={18} />
            </button>

            {/* Title & Tags */}
            <div className="mb-6">
              <div className="flex flex-wrap gap-2 mb-3">
                {activeProject.tags.map(tag => (
                  <span key={tag} className="text-[10px] font-bold tracking-wider uppercase px-2.5 py-0.75 rounded-md bg-primary/10 text-primary">
                    {tag}
                  </span>
                ))}
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white">
                {activeProject.title}
              </h3>
            </div>

            {/* Content */}
            <div className="space-y-6">
              <p className="text-gray-750 dark:text-gray-300 leading-relaxed">
                {activeProject.longDescription}
              </p>

              {/* Metrics Detail */}
              <div className="bg-gray-50 dark:bg-gray-900/60 border border-gray-150 dark:border-gray-800 rounded-2xl p-5">
                <h4 className="text-xs font-bold text-gray-450 dark:text-gray-400 uppercase tracking-wider mb-4 flex items-center space-x-1.5">
                  <Cpu size={14} className="text-primary" />
                  <span>Performance & Impact Metrics</span>
                </h4>
                
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="space-y-1">
                    <p className="text-xs text-gray-500 dark:text-gray-450 font-medium">Latency</p>
                    <p className="text-sm sm:text-base font-extrabold text-gray-900 dark:text-white">{activeProject.metrics.latency || activeProject.metrics.accuracy || "N/A"}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-gray-500 dark:text-gray-450 font-medium">Throughput</p>
                    <p className="text-sm sm:text-base font-extrabold text-gray-900 dark:text-white">{activeProject.metrics.throughput || activeProject.metrics.searchTime || "N/A"}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-gray-500 dark:text-gray-450 font-medium">Efficiency</p>
                    <p className="text-sm sm:text-base font-extrabold text-gray-900 dark:text-white">{activeProject.metrics.reliability || activeProject.metrics.tokens || activeProject.metrics.cost || "N/A"}</p>
                  </div>
                </div>
              </div>

              {/* Action Links */}
              <div className="flex space-x-4 pt-2">
                <a
                  href={activeProject.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center space-x-2 bg-gray-900 hover:bg-black text-white dark:bg-gray-850 dark:hover:bg-gray-800 font-semibold px-5 py-3 rounded-xl transition-colors duration-200 flex-1 text-center"
                >
                  <GithubIcon size={18} />
                  <span>View Code</span>
                </a>
                <a
                  href={activeProject.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center space-x-2 bg-primary hover:bg-primary-hover text-white font-semibold px-5 py-3 rounded-xl transition-colors duration-200 flex-1 text-center"
                >
                  <ExternalLink size={18} />
                  <span>Live Demo</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
