import { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, User, ChevronRight } from 'lucide-react';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: "Hi! I am Laxmi's automated assistant. Where would you like to go today?"
    }
  ]);
  const messagesEndRef = useRef(null);
  const messageIdCounter = useRef(2);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleAction = (label, actionType, tag = null) => {
    // Add user message clicking the button
    const userMsg = {
      id: messageIdCounter.current++,
      sender: 'user',
      text: label
    };
    
    // Add bot response confirming action
    let botResponse = "Sure thing!";
    if (actionType === 'toggle_theme') botResponse = "Toggling the theme now!";
    else if (actionType === 'scroll_to_projects') botResponse = tag ? `Filtering by ${tag} and scrolling to projects!` : "Scrolling to projects!";
    else if (actionType === 'scroll_to_resume') botResponse = "Navigating to Resume page!";
    else if (actionType === 'scroll_to_contact') botResponse = "Scrolling to contact form!";

    const botMsg = {
      id: messageIdCounter.current++,
      sender: 'bot',
      text: botResponse
    };

    setMessages(prev => [...prev, userMsg, botMsg]);

    // Execute the action
    setTimeout(() => {
      if (actionType === 'toggle_theme') {
        window.dispatchEvent(new CustomEvent('toggle-theme'));
      } else if (actionType === 'scroll_to_projects') {
        if (tag) {
          window.dispatchEvent(new CustomEvent('filter-projects', { detail: { tag } }));
        }
        const el = document.getElementById('projects');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      } else if (actionType === 'scroll_to_resume') {
        window.location.hash = '#resume';
      } else if (actionType === 'scroll_to_contact') {
        const el = document.getElementById('contact');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 500);
  };

  const menuOptions = [
    { label: "View Projects", type: "scroll_to_projects", tag: null },
    { label: "Show React Projects", type: "scroll_to_projects", tag: "React" },
    { label: "View Resume", type: "scroll_to_resume", tag: null },
    { label: "Contact Laxmi", type: "scroll_to_contact", tag: null },
    { label: "Toggle Theme", type: "toggle_theme", tag: null }
  ];

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end">
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-primary hover:bg-primary-hover text-white p-4 rounded-full shadow-2xl hover:scale-105 transition-all duration-350 cursor-pointer flex items-center justify-center relative group"
          aria-label="Open AI representative chatbot"
        >
          <MessageSquare size={24} />
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-accent border-2 border-white dark:border-dark-bg rounded-full"></span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="glass-panel w-[calc(100vw-2rem)] xs:w-[340px] sm:w-[380px] h-[480px] sm:h-[500px] rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-gray-150 dark:border-gray-800 animate-fade-in bg-white/90 dark:bg-dark-surface/90 backdrop-blur-xl">
          {/* Header */}
          <div className="bg-primary/5 dark:bg-primary/10 px-5 py-4 border-b border-gray-150 dark:border-gray-800 flex justify-between items-center">
            <div className="flex items-center select-none">
              <div className="relative w-9 h-9 rounded-full p-0.5 bg-gradient-to-tr from-primary to-accent shrink-0 shadow-sm">
                <div className="w-full h-full rounded-full overflow-hidden border border-white dark:border-gray-900 bg-gray-100">
                  <img 
                    src={`${import.meta.env.BASE_URL}self-picture.jpg`}
                    alt="Laxmi Prasad Mishra" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-450 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500 border border-white dark:border-gray-950"></span>
                </span>
              </div>
              <div className="text-left ml-3">
                <h4 className="text-sm font-bold text-gray-900 dark:text-white leading-tight">Laxmi's Assistant</h4>
                <span className="text-[9px] text-primary font-bold tracking-wide uppercase">Static Navigation</span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 hover:bg-gray-100 dark:hover:bg-gray-850 rounded-lg text-gray-400 hover:text-gray-650 transition-colors"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 chat-scrollbar">
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'} items-start space-x-2`}>
                {m.sender === 'bot' && (
                  <div className="w-6 h-6 rounded-full overflow-hidden border border-gray-250 dark:border-gray-800 shrink-0 mt-0.5 shadow-sm">
                    <img 
                      src={`${import.meta.env.BASE_URL}self-picture.jpg`}
                      alt="Laxmi's AI" 
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                
                <div className={`max-w-[75%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed text-left ${
                  m.sender === 'user'
                    ? 'bg-primary text-white rounded-tr-none'
                    : 'bg-gray-100 dark:bg-gray-850 text-gray-800 dark:text-gray-200 rounded-tl-none border border-gray-150/40 dark:border-gray-800/40'
                }`}>
                  <p className="whitespace-pre-line">{m.text}</p>
                </div>

                {m.sender === 'user' && (
                  <div className="bg-gray-250 dark:bg-gray-800 text-gray-600 dark:text-gray-300 p-1.5 rounded-lg shrink-0 mt-0.5">
                    <User size={14} />
                  </div>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Menu Options Footer */}
          <div className="p-3 bg-gray-50 dark:bg-gray-900 border-t border-gray-150 dark:border-gray-800">
            <p className="text-xs text-gray-500 dark:text-gray-450 mb-2 font-medium px-1">Select an option:</p>
            <div className="flex flex-col gap-1.5 max-h-[140px] overflow-y-auto chat-scrollbar pr-1">
              {menuOptions.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAction(opt.label, opt.type, opt.tag)}
                  className="flex items-center justify-between text-sm text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-850 border border-gray-200 dark:border-gray-800 hover:border-primary/50 dark:hover:border-primary/50 hover:bg-primary/5 dark:hover:bg-primary/10 px-3.5 py-2.5 rounded-xl transition-all cursor-pointer text-left"
                >
                  <span>{opt.label}</span>
                  <ChevronRight size={16} className="text-gray-400 group-hover:text-primary" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

