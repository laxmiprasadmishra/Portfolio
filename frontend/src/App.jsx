import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Activities from './components/Activities';
import Blog from './components/Blog';
import Contact from './components/Contact';
import Chatbot from './components/Chatbot';
import Resume from './components/Resume';
import TechnicalRoadmap from './components/TechnicalRoadmap';

function App() {
  const getRoute = () => {
    if (window.location.hash === '#resume' || window.location.pathname === '/resume') {
      return '/resume';
    }
    if (window.location.hash === '#technical' || window.location.pathname === '/technical') {
      return '/technical';
    }
    return '/';
  };

  const [currentPath, setCurrentPath] = useState(getRoute());

  // Sync state with popstate event (SPA routing)
  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(getRoute());
    };
    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  // Initialize state based on user system preference or localStorage
  const [darkTheme, setDarkTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Apply dark class to html document node
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkTheme) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkTheme]);

  // Listen for agent theme toggle requests
  useEffect(() => {
    const handleToggleTheme = () => {
      setDarkTheme(prev => !prev);
    };
    window.addEventListener('toggle-theme', handleToggleTheme);
    return () => window.removeEventListener('toggle-theme', handleToggleTheme);
  }, []);

  // Log visitor traffic logs on initial mount
  useEffect(() => {
    const sendTrafficLog = async () => {
      try {
        const url = window.location.protocol === 'file:' ? 'http://localhost:8000/api/logs' : '/api/logs';
        await fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            path: window.location.pathname + window.location.hash,
            referrer: document.referrer || null,
            user_agent: navigator.userAgent,
            screen_size: `${window.innerWidth}x${window.innerHeight}`
          })
        });
      } catch (err) {
        // Silently capture logs logging failures
        console.warn("Traffic logger is disabled or backend offline:", err);
      }
    };
    sendTrafficLog();
  }, []);

  if (currentPath === '/resume') {
    return <Resume />;
  }

  if (currentPath === '/technical') {
    return <TechnicalRoadmap />;
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-dark-bg dark:text-gray-100 transition-colors duration-300">
      {/* Navigation */}
      <Navbar darkTheme={darkTheme} setDarkTheme={setDarkTheme} />

      {/* Main Layout Sections */}
      <main className="relative z-10">
        <Hero />
        <Projects />
        <Blog />
        <Activities />
        <Contact />
      </main>

      {/* Interactive AI Agent Chatbot */}
      <Chatbot />

      {/* Footer */}
      <footer className="py-10 text-center border-t border-gray-100 dark:border-gray-900 bg-gray-50 dark:bg-dark-surface/30">
        <div className="max-w-6xl mx-auto px-4 text-xs sm:text-sm text-gray-450 dark:text-gray-400 space-y-2">
          <p>&copy; {new Date().getFullYear()} Laxmi Prasad Mishra. All rights reserved.</p>
          <p className="text-gray-400 dark:text-gray-500 font-mono">
            // Powered by FastAPI, React, Tailwind CSS, & Google Cloud Run
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
