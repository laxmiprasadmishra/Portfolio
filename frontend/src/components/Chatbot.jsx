import { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, User, Loader2 } from 'lucide-react';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: "Hi! I am Laxmi's AI Agent. I can answer questions about his experience and projects, and directly control the website on your behalf! Try asking me to 'switch to dark mode', 'show Go projects', or 'scroll to contact'!"
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const messageIdCounter = useRef(2);

  const suggestions = [
    "Switch theme to dark mode",
    "Show Go projects",
    "Tell me about your experience",
    "How can I contact you?"
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const handleSend = async (textToSend) => {
    const msgText = textToSend || input;
    if (!msgText.trim()) return;

    // Add user message
    const userMsg = {
      id: messageIdCounter.current++,
      sender: 'user',
      text: msgText
    };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const url = window.location.protocol === 'file:' ? 'http://localhost:8000/api/chat' : '/api/chat';
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ message: msgText })
      });

      if (response.ok) {
        const data = await response.json();
        setMessages(prev => [
          ...prev,
          {
            id: messageIdCounter.current++,
            sender: 'bot',
            text: data.response
          }
        ]);

        // Execute webpage interactions requested by the AI agent
        if (data.action) {
          const { type, tag } = data.action;
          if (type === 'toggle_theme') {
            window.dispatchEvent(new CustomEvent('toggle-theme'));
          } else if (type === 'scroll_to_projects') {
            if (tag) {
              window.dispatchEvent(new CustomEvent('filter-projects', { detail: { tag } }));
            }
            const el = document.getElementById('projects');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          } else if (type === 'scroll_to_activities') {
            const el = document.getElementById('activities');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          } else if (type === 'scroll_to_blog') {
            const el = document.getElementById('blog');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          } else if (type === 'scroll_to_contact') {
            const el = document.getElementById('contact');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          } else if (type === 'scroll_to_home') {
            const el = document.getElementById('home');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }
        }
      } else {
        throw new Error('API response failed');
      }
    } catch (err) {
      console.error(err);
      setMessages(prev => [
        ...prev,
        {
          id: messageIdCounter.current++,
          sender: 'bot',
          text: "Sorry, I had trouble connecting to the server. Please try again or reach out directly via the contact form!"
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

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
        <div className="glass-panel w-[calc(100vw-2rem)] xs:w-[340px] sm:w-[380px] h-[480px] sm:h-[500px] rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-gray-150 dark:border-gray-800 animate-fade-in">
          {/* Header */}
          <div className="bg-primary/5 dark:bg-primary/10 px-5 py-4 border-b border-gray-150 dark:border-gray-800 flex justify-between items-center">
            <div className="flex items-center select-none">
              <div className="relative w-9 h-9 rounded-full p-0.5 bg-gradient-to-tr from-primary to-accent shrink-0 shadow-sm">
                <div className="w-full h-full rounded-full overflow-hidden border border-white dark:border-gray-900 bg-gray-100">
                  <img 
                    src="/self-picture.png" 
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
                <span className="text-[9px] text-primary font-bold tracking-wide uppercase">AI Representative</span>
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
                      src="/self-picture.png" 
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
            
            {loading && (
              <div className="flex justify-start items-center space-x-2">
                <div className="w-6 h-6 rounded-full overflow-hidden border border-gray-250 dark:border-gray-800 shrink-0 mt-0.5 shadow-sm">
                  <img 
                    src="/self-picture.png" 
                    alt="Laxmi's AI" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="bg-gray-100 dark:bg-gray-850 text-gray-500 dark:text-gray-450 px-3.5 py-2 rounded-2xl text-sm flex items-center space-x-1.5">
                  <Loader2 className="animate-spin" size={13} />
                  <span>Representative is typing...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions */}
          {messages.length === 1 && (
            <div className="px-4 py-2 border-t border-gray-150 dark:border-gray-800/60 bg-gray-50/50 dark:bg-gray-900/10 flex flex-wrap gap-1.5 justify-start">
              {suggestions.map((s, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(s)}
                  className="text-[10px] text-primary border border-primary/20 dark:border-primary/30 hover:bg-primary/5 bg-transparent font-medium px-2 py-1 rounded-lg transition-colors cursor-pointer"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Input Footer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 bg-gray-50 dark:bg-gray-900 border-t border-gray-150 dark:border-gray-800 flex items-center space-x-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me something about Laxmi..."
              disabled={loading}
              className="flex-1 bg-white dark:bg-gray-850 border border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white px-3.5 py-2 rounded-xl text-sm outline-none focus:border-primary transition-colors disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="bg-primary hover:bg-primary-hover text-white p-2 rounded-xl shadow-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center cursor-pointer"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
