import { useState } from 'react';
import { 
  ArrowLeft, Mail, Phone, 
  Download, Share2, Printer, 
  Award, Code, Database, Check, Wrench, Sparkles
} from 'lucide-react';

const Github = ({ size = 16, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = ({ size = 16, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export default function Resume() {
  const [copied, setCopied] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCopyEmail = (e) => {
    e.preventDefault();
    navigator.clipboard.writeText("laxmiprasad.gudu@gmail.com");
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  const resumeData = {
    name: "Laxmi Prasad Mishra",
    title: "Full-Stack Software Engineer & Architect",
    contact: {
      email: "laxmiprasad.gudu@gmail.com",
      phone: "+91-7064754314",
      github: "https://github.com/laxmiprasadmishra/Portfolio",
      linkedin: "https://www.linkedin.com/in/laxmi-prasad-mishra",
      githubLabel: "github.com/laxmiprasadmishra/Portfolio",
      linkedinLabel: "linkedin.com/in/laxmi-prasad-mishra"
    },
    summary: "Detail-oriented Software Engineer with a solid academic foundation in Computer Science and hands-on expertise in full-stack web development, database systems, and cloud infrastructure. Proficient in Java, JavaScript, Python, and SQL, with a proven track record of designing relational DBMS architectures, interactive computational visualization engines, and responsive e-commerce platforms. Recognized for clean code practices, analytical problem-solving, and cross-functional technical collaboration.",
    skills: [
      { category: "Programming", list: ["Java", "JavaScript", "SQL", "React"], icon: <Code className="text-primary" size={18} /> },
      { category: "Database", list: ["SQL Schema Design", "Queries & Joins", "Transactions"], icon: <Database className="text-accent" size={18} /> },
      { category: "Tools & Other", list: ["Git & GitHub", "HTML5 & CSS3", "REST APIs"], icon: <Wrench className="text-green-500" size={18} /> },
      { category: "Soft Skills", list: ["Communication", "Adaptability", "Collaboration"], icon: <Sparkles className="text-yellow-500" size={18} /> }
    ],
    projects: [
      {
        title: "College Database Management System",
        github: "https://github.com/laxmiprasadmishra/College_Database_management",
        description: "End-to-end system to manage students, courses, enrollments, faculty, and fees with a Java desktop UI over an SQL backend. Implements role-based authentication, input validation, secure CRUD via JDBC prepared statements, and transaction-safe fee updates with printable receipts. Includes ER design, reporting (capacity, fee status), search/filters, and a modular MVC-style code structure."
      },
      {
        title: "DSA Visualizer",
        github: "https://github.com/laxmiprasadmishra/DtaStructure_Game",
        description: "Interactive React/JavaScript app to visualize sorting (Bubble, Selection, Insertion, Merge, Quick), searching (Linear, Binary), and graph traversals (BFS/DFS). Offers step/pause controls, adjustable speed and input size, and state/code highlighting to reinforce learning. Responsive UI with reusable components and clean separation of logic and rendering."
      },
      {
        title: "E-commerce Platform",
        github: "https://github.com/laxmiprasadmishra/BuyOnline",
        description: "React-based storefront featuring product catalog, search/filter, product details, and a persistent cart with price totals. Implements client-side routing, protected routes (auth-ready), lazy loading, and global state management; integrates with a mock API. Built with responsive design and a modular structure across services, components, and pages."
      }
    ],
    education: [
      {
        degree: "B.Tech in Computer Science and Engineering",
        institution: "ITER (SOA)",
        period: "Nov 2022 – Nov 2026",
        score: "CGPA: 8.12"
      },
      {
        degree: "Class 12 (CBSE)",
        institution: "Carmel English Medium School (PCMC)",
        period: "2021",
        score: "75.5%"
      },
      {
        degree: "Class 10 (CBSE)",
        institution: "Kendriya Vidyalaya Charbatia, Cuttack",
        period: "2018",
        score: "73.4%"
      }
    ],
    certifications: [
      { title: "Build Real-World AI Apps with Gemini & Imagen", issuer: "Google Cloud", date: "Aug 2025", image: "backend/assets/certificate build real world.png" },
      { title: "Prompt Design in Vertex AI", issuer: "Google Cloud", date: "Sep 2025", image: "backend/assets/certificate vertex ai.png" },
      { title: "Salesforce Agentforce (AgentBlazer Champion eligible)", issuer: "Salesforce", date: "2025", image: "backend/assets/certificate sales force.png" },
      { title: "SAP Certified Associate: Data Analyst (SAP Analytics Cloud)", issuer: "SAP", date: "", image: null }
    ]
  };

  const handleBackToPortfolio = () => {
    if (window.location.protocol === 'file:') {
      window.location.hash = '#home';
    } else {
      window.history.pushState({}, '', '/');
      window.dispatchEvent(new Event('popstate'));
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 dark:bg-dark-bg dark:text-gray-100 py-8 px-4 sm:px-6 lg:px-8 print:py-0 print:px-0 transition-colors duration-300">
      
      {/* Print styles override */}
      <style dangerouslySetInnerHTML={{__html: `
        @media print {
          body {
            background-color: white !important;
            color: black !important;
          }
          .no-print {
            display: none !important;
          }
          .print-card {
            border: none !important;
            box-shadow: none !important;
            background: transparent !important;
            padding: 0 !important;
            margin: 0 !important;
          }
          .print-title {
            color: black !important;
          }
        }
      `}} />

      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Navigation & Actions Header */}
        <div className="flex justify-between items-center no-print bg-white/70 dark:bg-dark-surface/50 backdrop-blur-md px-6 py-4 rounded-2xl border border-gray-200/50 dark:border-gray-880/50 shadow-md">
          <button 
            onClick={handleBackToPortfolio}
            className="flex items-center space-x-2 text-sm font-semibold text-gray-600 hover:text-primary dark:text-gray-300 dark:hover:text-primary transition-colors duration-150 cursor-pointer bg-transparent border-none outline-none"
          >
            <ArrowLeft size={16} />
            <span>Back to Portfolio</span>
          </button>
          
          <div className="flex items-center space-x-3">
            <button 
              onClick={handleShare}
              className="p-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-750 dark:text-gray-200 transition-colors duration-155 relative cursor-pointer border-none outline-none"
              title="Share Resume Link"
            >
              {copied ? <Check size={18} className="text-green-500" /> : <Share2 size={18} />}
              {copied && (
                <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-xs px-2.5 py-1 rounded shadow-md whitespace-nowrap z-50 animate-fade-in">
                  Link Copied!
                </span>
              )}
            </button>
            <button 
              onClick={handlePrint}
              className="p-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-750 dark:text-gray-200 transition-colors duration-155 cursor-pointer border-none outline-none"
              title="Print Resume"
            >
              <Printer size={18} />
            </button>
            <a 
              href="resume.pdf"
              download="Laxmi_Prasad_Mishra_Resume.pdf"
              className="flex items-center space-x-2 bg-primary hover:bg-primary-hover text-white font-semibold px-4 py-2.5 rounded-xl shadow-md shadow-primary/10 hover:shadow-primary/20 transition-all duration-155 text-sm cursor-pointer"
              title="Download PDF Resume"
            >
              <Download size={16} />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        {/* Main Resume Sheet */}
        <div className="bg-white dark:bg-dark-surface rounded-3xl border border-gray-150 dark:border-gray-850 shadow-xl overflow-hidden print-card">
          
          <div className="p-8 sm:p-12 space-y-10">
            {/* Header Block */}
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6 border-b border-gray-100 dark:border-gray-800 pb-8">
              <div className="space-y-3">
                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white print-title">
                  {resumeData.name}
                </h1>
                <p className="text-lg sm:text-xl font-semibold text-primary dark:text-primary-light">
                  {resumeData.title}
                </p>
              </div>

              {/* Contact Information */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-2.5 text-sm text-gray-655 dark:text-gray-350">
                <div className="relative">
                  <button 
                    onClick={handleCopyEmail}
                    className="flex items-center space-x-2.5 hover:text-primary transition-colors bg-transparent border-none p-0 outline-none cursor-pointer text-left"
                    title="Copy Email to Clipboard"
                  >
                    <Mail size={16} className="text-gray-400 shrink-0" />
                    <span className="truncate">{resumeData.contact.email}</span>
                  </button>
                  {emailCopied && (
                    <span className="absolute bottom-full left-0 bg-gray-900 dark:bg-gray-800 text-white text-xs px-2.5 py-1 rounded shadow-md whitespace-nowrap z-50 transition-all animate-fade-in">
                      Email copied!
                    </span>
                  )}
                </div>
                <a href={`tel:${resumeData.contact.phone}`} className="flex items-center space-x-2.5 hover:text-primary transition-colors">
                  <Phone size={16} className="text-gray-400" />
                  <span>{resumeData.contact.phone}</span>
                </a>
                <a href={resumeData.contact.github} target="_blank" rel="noreferrer" className="flex items-center space-x-2.5 hover:text-primary transition-colors">
                  <Github size={16} className="text-gray-400" />
                  <span>{resumeData.contact.githubLabel}</span>
                </a>
                <a href={resumeData.contact.linkedin} target="_blank" rel="noreferrer" className="flex items-center space-x-2.5 hover:text-primary transition-colors">
                  <Linkedin size={16} className="text-gray-400" />
                  <span>{resumeData.contact.linkedinLabel}</span>
                </a>
              </div>
            </div>

            {/* Summary Section */}
            <div className="space-y-3">
              <h2 className="text-lg font-bold uppercase tracking-wider text-gray-900 dark:text-white border-l-4 border-primary pl-3">
                Professional Summary
              </h2>
              <p className="text-gray-655 dark:text-gray-350 text-sm sm:text-base leading-relaxed text-justify">
                {resumeData.summary}
              </p>
            </div>

            {/* Technical Skills Section */}
            <div className="space-y-4">
              <h2 className="text-lg font-bold uppercase tracking-wider text-gray-900 dark:text-white border-l-4 border-primary pl-3">
                Skills & Technical Expertise
              </h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {resumeData.skills.map((skillGroup, idx) => (
                  <div key={idx} className="glass-panel p-4 rounded-xl border border-gray-150/50 dark:border-gray-800/50 bg-gray-50/50 dark:bg-dark-bg/20">
                    <div className="flex items-center space-x-2 mb-2">
                      {skillGroup.icon}
                      <h3 className="font-semibold text-gray-800 dark:text-gray-200 text-sm sm:text-base">
                        {skillGroup.category}
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {skillGroup.list.map((skill, sIdx) => (
                        <span key={sIdx} className="text-xs font-medium bg-gray-100 text-gray-850 dark:bg-gray-800 dark:text-gray-300 px-2.5 py-1 rounded-md">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Projects Section */}
            <div className="space-y-5">
              <h2 className="text-lg font-bold uppercase tracking-wider text-gray-900 dark:text-white border-l-4 border-primary pl-3">
                Key Engineering Projects
              </h2>

              <div className="space-y-5">
                {resumeData.projects.map((project, idx) => (
                  <div key={idx} className="group relative border-b border-gray-100 dark:border-gray-850 pb-5 last:border-b-0 last:pb-0">
                    <div className="flex items-center justify-between gap-4 mb-2">
                      <h3 className="font-bold text-gray-900 dark:text-white text-base sm:text-lg group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>
                      <a 
                        href={project.github} 
                        target="_blank" 
                        rel="noreferrer"
                        className="text-xs font-semibold text-primary hover:underline flex items-center space-x-1 no-print shrink-0"
                      >
                        <Github size={12} />
                        <span>Source Code</span>
                      </a>
                    </div>
                    <p className="text-gray-655 dark:text-gray-350 text-xs sm:text-sm leading-relaxed text-justify">
                      {project.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Education Section */}
            <div className="space-y-5">
              <h2 className="text-lg font-bold uppercase tracking-wider text-gray-900 dark:text-white border-l-4 border-primary pl-3">
                Education
              </h2>

              <div className="relative border-l border-gray-200 dark:border-gray-800 ml-3.5 pl-6 space-y-6">
                {resumeData.education.map((edu, idx) => (
                  <div key={idx} className="relative">
                    {/* timeline bullet */}
                    <div className="absolute -left-9 top-1 w-5 h-5 rounded-full border-4 border-white dark:border-dark-surface bg-primary shadow-sm"></div>
                    
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-1">
                      <div>
                        <h3 className="font-bold text-gray-900 dark:text-white text-sm sm:text-base">
                          {edu.degree}
                        </h3>
                        <p className="text-sm font-semibold text-primary/95 dark:text-primary-light">
                          {edu.institution}
                        </p>
                      </div>
                      <div className="text-left sm:text-right shrink-0">
                        <span className="inline-block bg-primary/10 dark:bg-primary/20 text-primary dark:text-primary-light text-xs font-bold px-2.5 py-0.5 rounded-full mb-1">
                          {edu.score}
                        </span>
                        <p className="text-xs text-gray-500 dark:text-gray-450 font-medium">
                          {edu.period}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications Section */}
            <div className="space-y-4">
              <h2 className="text-lg font-bold uppercase tracking-wider text-gray-900 dark:text-white border-l-4 border-primary pl-3">
                Certifications & Training
              </h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {resumeData.certifications.map((cert, idx) => {
                  const content = (
                    <>
                      <div className="p-2 rounded-lg bg-primary/10 text-primary dark:bg-primary/25 dark:text-primary-light shrink-0 mt-0.5">
                        <Award size={16} />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-800 dark:text-gray-200 text-xs sm:text-sm group-hover:text-primary transition-colors text-left">
                          {cert.title}
                        </h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 text-left font-medium">
                          {cert.issuer} {cert.date ? `• ${cert.date}` : ""}
                        </p>
                      </div>
                    </>
                  );

                  return cert.image ? (
                    <a 
                      key={idx} 
                      href={cert.image} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-start space-x-3 p-3.5 bg-gray-50/50 dark:bg-dark-bg/25 border border-gray-150/40 dark:border-gray-850/40 rounded-xl hover:border-primary/50 hover:shadow-md transition-all group cursor-pointer"
                    >
                      {content}
                    </a>
                  ) : (
                    <div key={idx} className="flex items-start space-x-3 p-3.5 bg-gray-50/50 dark:bg-dark-bg/25 border border-gray-150/40 dark:border-gray-850/40 rounded-xl">
                      {content}
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>

        {/* Footer info (print layout details) */}
        <div className="text-center text-xs text-gray-400 dark:text-gray-500 font-mono no-print pt-2">
          // Digital format of {resumeData.name}'s CV
        </div>
      </div>
    </div>
  );
}
