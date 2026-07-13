import { useState, useEffect } from 'react';
import { FileText, ArrowRight, Mail, Briefcase, Calendar } from 'lucide-react';

const GithubIcon = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Hero() {
  const [emailCopied, setEmailCopied] = useState(false);
  const skills = [
    { category: 'Frontend', list: 'React, TypeScript, Next.js, Tailwind' },
    { category: 'Backend', list: 'FastAPI, Python, Go, Node.js, PostgreSQL' },
    { category: 'DevOps', list: 'Docker, GCP, Kubernetes, CI/CD' }
  ];

  const handleCopyEmail = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText("laxmiprasad.gudu@gmail.com");
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  const [experiences, setExperiences] = useState([
    {
      role: "DevOps Engineer (Internship)",
      company: "ClinchEdge Workforce Technologies",
      period: "May 2026 - Present",
      description: "Streamlining deployment workflows, optimizing CI/CD pipelines, and working with modern cloud infrastructure using Azure DevOps Services. Collaborating on hands-on applications of concepts and technical training program orientation for efficient software delivery."
    }
  ]);

  // Load profile database experiences on mount
  useEffect(() => {
    const fetchExperiences = async () => {
      try {
        const url = window.location.protocol === 'file:' ? 'http://localhost:8000/api/linkedin/profile' : '/api/linkedin/profile';
        const response = await fetch(url);
        if (response.ok) {
          const data = await response.json();
          if (data.experiences && data.experiences.length > 0) {
            // Sort experiences so latest roles appear first
            const sortedExps = [...data.experiences].sort((a, b) => {
              return b.start_date.localeCompare(a.start_date);
            });
            const mapped = sortedExps.map(exp => ({
              role: exp.role,
              company: exp.company,
              period: exp.end_date ? `${exp.start_date} - ${exp.end_date}` : `${exp.start_date} - Present`,
              description: exp.description || ""
            }));
            setExperiences(mapped);
          }
        }
      } catch (err) {
        console.warn("Error retrieving LinkedIn experiences:", err);
      }
    };
    fetchExperiences();
  }, []);

  return (
    <section id="home" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto animate-slide-up">
      {/* Intro Hero Box */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6 text-left">
          <div className="space-y-4">
            <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider animate-pulse">
              <span>Available for Opportunities</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-none">
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent animate-gradient">Laxmi Prasad Mishra</span>
            </h1>
          </div>
          
          <p className="text-xl font-medium text-gray-700 dark:text-gray-300">
            Full-Stack Software Engineer & Systems Architect
          </p>
          
          <p className="text-base text-gray-655 dark:text-gray-400 max-w-2xl leading-relaxed">
            I engineer highly scalable, production-grade applications, high-performance backends, and robust cloud architectures. Specializing in React, Python (FastAPI), and distributed infrastructure, I translate complex technical designs into efficient, clean, and reliable systems.
          </p>

          {/* Social & Download Actions */}
          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href="#contact"
              className="inline-flex items-center space-x-2 bg-primary hover:bg-primary-hover text-white font-semibold px-6 py-3 rounded-xl shadow-lg shadow-primary/25 hover:shadow-primary/35 transition-all duration-200"
            >
              <span>Get In Touch</span>
              <ArrowRight size={18} />
            </a>
            <button
              onClick={() => {
                if (window.location.protocol === 'file:') {
                  window.location.hash = '#resume';
                } else {
                  window.history.pushState({}, '', '/resume');
                  window.dispatchEvent(new Event('popstate'));
                }
              }}
              className="inline-flex items-center space-x-2 bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-800 dark:text-gray-200 font-semibold px-6 py-3 rounded-xl border border-gray-200 dark:border-gray-700 transition-all duration-200 cursor-pointer"
            >
              <FileText size={18} />
              <span>Resume</span>
            </button>
          </div>

          {/* Icon Contacts */}
          <div className="flex items-center space-x-5 pt-4 text-gray-455 dark:text-gray-400">
            <a href="https://github.com/laxmiprasadmishra" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
              <GithubIcon size={20} />
            </a>
            <a href="https://www.linkedin.com/in/laxmi-prasad-mishra" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">
              <LinkedinIcon size={20} />
            </a>
            <div className="relative inline-block">
              <button 
                onClick={handleCopyEmail}
                className="hover:text-primary transition-colors cursor-pointer flex items-center justify-center bg-transparent border-none p-0 outline-none"
                title="Copy Email to Clipboard"
              >
                <Mail size={20} />
              </button>
              {emailCopied && (
                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-gray-900 dark:bg-gray-800 text-white text-xs px-2.5 py-1 rounded shadow-md whitespace-nowrap z-50 transition-all animate-fade-in">
                  Email copied!
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Technical Profile Grid Card */}
        <div className="lg:col-span-5 space-y-6">

          {/* Profile Card */}
          <div className="glass-panel rounded-2xl p-6 shadow-2xl relative overflow-hidden group flex flex-col items-center text-center">
            {/* Ambient background glow */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary to-accent opacity-25 blur-2xl rounded-full group-hover:scale-150 transition-transform duration-500"></div>
            
            <div className="relative w-32 h-32 rounded-full p-1 bg-gradient-to-tr from-primary to-accent shadow-md group-hover:scale-105 transition-all duration-300">
              <div className="w-full h-full rounded-full overflow-hidden border-2 border-white dark:border-gray-950">
                <img 
                  src={`${import.meta.env.BASE_URL}self-picture.jpg`}
                  alt="Laxmi Prasad Mishra" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            
            <div className="mt-4 space-y-1">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Laxmi Prasad Mishra</h3>
              <p className="text-sm font-semibold text-primary">Full-Stack Software Engineer</p>
              <p className="text-xs text-gray-550 dark:text-gray-400 font-mono">// Ready to deploy code</p>
            </div>
          </div>

          {/* Primary Stack Card */}
          <div className="glass-panel rounded-2xl p-6 shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-primary to-accent opacity-20 blur-2xl rounded-full"></div>
            
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 text-left border-b border-gray-150 dark:border-gray-800 pb-2">
              Primary Stack
            </h3>
            
            <div className="space-y-4 text-left">
              {skills.map((s, idx) => (
                <div key={idx} className="space-y-1">
                  <span className="text-xs font-semibold text-primary uppercase tracking-wider">{s.category}</span>
                  <p className="text-sm text-gray-800 dark:text-gray-300 font-medium">{s.list}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-gray-150 dark:border-gray-800 text-left text-xs text-gray-450 dark:text-gray-400">
              <code className="text-gray-500">// Fully containerized and optimized</code>
            </div>
          </div>
        </div>
      </div>

      {/* Experience Timeline Section */}
      <div id="experience" className="mt-32 text-left">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white mb-8 border-b border-gray-150 dark:border-gray-850 pb-3">
          Professional Timeline
        </h2>
        
        <div className="space-y-8 relative before:absolute before:inset-0 before:right-auto before:left-4 before:w-0.5 before:bg-gray-200 dark:before:bg-gray-800">
          {experiences.map((exp, idx) => (
            <div key={idx} className="relative pl-10 group">
              {/* timeline bullet */}
              <div className="absolute left-2 top-1.5 w-4.5 h-4.5 rounded-full border-4 border-white dark:border-dark-bg bg-primary shadow-sm transition-transform group-hover:scale-125 z-10"></div>
              
              <div className="glass-panel p-6 rounded-xl hover:shadow-xl transition-all duration-200">
                <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
                  <div className="flex items-center space-x-2">
                    <Briefcase className="text-primary" size={18} />
                    <h4 className="text-lg font-bold text-gray-900 dark:text-white">{exp.role}</h4>
                  </div>
                  <div className="flex items-center space-x-1.5 text-sm text-gray-500 dark:text-gray-450 font-medium">
                    <Calendar size={14} />
                    <span>{exp.period}</span>
                  </div>
                </div>
                
                <p className="text-sm font-semibold text-primary/95 dark:text-primary mb-3">
                  {exp.company}
                </p>
                
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {exp.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
