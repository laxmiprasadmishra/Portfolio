import { useState } from 'react';
import { Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

export default function Contact() {
  // =========================================================================
  // LIGHTWEIGHT EMAIL & WEBHOOK NOTIFICATION SETUP
  // =========================================================================
  // 1. FORMSPREE: Set this to your Formspree Form ID (e.g. "mjvnygqo") to route submissions directly to your email address.
  // 2. WEBHOOK: Set this to a Discord/Slack webhook URL to push instant channel alerts when a contact form is submitted.
  // =========================================================================
  const FORMSPREE_FORM_ID = ""; // e.g. "xlnpgeay"
  const WEBHOOK_URL = "";        // e.g. "https://discord.com/api/webhooks/..."

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle, sending, success, error
  const [errorMessage, setErrorMessage] = useState('');

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required.';
    else if (formData.name.length < 2) tempErrors.name = 'Name must be at least 2 characters.';

    if (!formData.email.trim()) tempErrors.email = 'Email is required.';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) tempErrors.email = 'Email is invalid.';

    if (!formData.subject.trim()) tempErrors.subject = 'Subject is required.';
    else if (formData.subject.length < 2) tempErrors.subject = 'Subject must be at least 2 characters.';

    if (!formData.message.trim()) tempErrors.message = 'Message is required.';
    else if (formData.message.length < 10) tempErrors.message = 'Message must be at least 10 characters.';

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error for that field on edit
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('sending');
    setErrorMessage('');

    try {
      // 1. Send locally to FastAPI backend (if running/active)
      let backendSuccess = false;
      try {
        const url = window.location.protocol === 'file:' ? 'http://localhost:8000/api/contact' : '/api/contact';
        const response = await fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(formData)
        });
        const data = await response.json();
        if (response.ok && data.status === 'success') {
          backendSuccess = true;
        }
      } catch (backendErr) {
        console.warn("FastAPI backend contact logger is offline/unavailable. Falling back to active notifications.", backendErr);
      }

      // 2. Formspree Notification Routing
      let formspreeSuccess = false;
      if (FORMSPREE_FORM_ID) {
        try {
          const formspreeResponse = await fetch(`https://formspree.io/f/${FORMSPREE_FORM_ID}`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json'
            },
            body: JSON.stringify(formData)
          });
          if (formspreeResponse.ok) {
            formspreeSuccess = true;
          }
        } catch (formspreeErr) {
          console.error("Formspree notification routing failed:", formspreeErr);
        }
      }

      // 3. Webhook Channel Notifications
      if (WEBHOOK_URL) {
        try {
          await fetch(WEBHOOK_URL, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              content: `🔔 **New Contact Submission Received!**\n👤 **Name:** ${formData.name}\n✉️ **Email:** ${formData.email}\n📌 **Subject:** ${formData.subject}\n💬 **Message:**\n${formData.message}`
            })
          });
        } catch (webhookErr) {
          console.error("Webhook channel alerting failed:", webhookErr);
        }
      }

      // Deem submission successful if local backend logged it or Formspree succeeded
      // If neither ran or both failed, return error only if Formspree was configured and failed.
      if (backendSuccess || formspreeSuccess || (!FORMSPREE_FORM_ID && !WEBHOOK_URL)) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
        setErrorMessage('Failed to transmit form details to notification endpoint.');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
      setErrorMessage('Network connection error. Please try again later.');
    }
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto border-t border-gray-100 dark:border-gray-900">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white mb-4">
          Get In Touch
        </h2>
        <p className="text-gray-650 dark:text-gray-400">
          Have an engineering project, a job opportunity, or just want to connect? Send me a message below.
        </p>
      </div>

      <div className="max-w-xl mx-auto">
        <div className="glass-panel p-6 sm:p-8 rounded-3xl shadow-xl">
          {/* Submission Alerts */}
          {status === 'success' && (
            <div className="mb-6 flex items-center space-x-3 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-300 p-4 rounded-xl border border-emerald-250 dark:border-emerald-900/50 animate-fade-in">
              <CheckCircle className="shrink-0" size={20} />
              <p className="text-sm font-semibold text-left">Message received! Thank you, I'll get back to you shortly.</p>
            </div>
          )}

          {status === 'error' && (
            <div className="mb-6 flex items-center space-x-3 bg-rose-50 dark:bg-rose-950/30 text-rose-800 dark:text-rose-300 p-4 rounded-xl border border-rose-250 dark:border-rose-900/50 animate-fade-in">
              <AlertCircle className="shrink-0" size={20} />
              <p className="text-sm font-semibold text-left">{errorMessage}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5 text-left">
            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-xs font-bold text-gray-700 dark:text-gray-450 uppercase tracking-wide mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                disabled={status === 'sending'}
                className={`w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-900 border text-gray-900 dark:text-white text-sm outline-none transition-colors duration-200 ${
                  errors.name 
                    ? 'border-rose-400 focus:border-rose-500' 
                    : 'border-gray-200 focus:border-primary dark:border-gray-800 dark:focus:border-primary'
                }`}
                placeholder="John Doe"
              />
              {errors.name && <p className="text-xs text-rose-500 mt-1">{errors.name}</p>}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-xs font-bold text-gray-700 dark:text-gray-450 uppercase tracking-wide mb-1.5">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                disabled={status === 'sending'}
                className={`w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-900 border text-gray-900 dark:text-white text-sm outline-none transition-colors duration-200 ${
                  errors.email 
                    ? 'border-rose-400 focus:border-rose-500' 
                    : 'border-gray-200 focus:border-primary dark:border-gray-800 dark:focus:border-primary'
                }`}
                placeholder="john@example.com"
              />
              {errors.email && <p className="text-xs text-rose-500 mt-1">{errors.email}</p>}
            </div>

            {/* Subject */}
            <div>
              <label htmlFor="subject" className="block text-xs font-bold text-gray-700 dark:text-gray-450 uppercase tracking-wide mb-1.5">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                disabled={status === 'sending'}
                className={`w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-900 border text-gray-900 dark:text-white text-sm outline-none transition-colors duration-200 ${
                  errors.subject 
                    ? 'border-rose-400 focus:border-rose-500' 
                    : 'border-gray-200 focus:border-primary dark:border-gray-800 dark:focus:border-primary'
                }`}
                placeholder="Job Inquiry / Project Idea"
              />
              {errors.subject && <p className="text-xs text-rose-500 mt-1">{errors.subject}</p>}
            </div>

            {/* Message */}
            <div>
              <label htmlFor="message" className="block text-xs font-bold text-gray-700 dark:text-gray-450 uppercase tracking-wide mb-1.5">
                Message Content
              </label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                disabled={status === 'sending'}
                className={`w-full px-4 py-3 rounded-xl bg-gray-50 dark:bg-gray-900 border text-gray-900 dark:text-white text-sm outline-none transition-colors duration-200 resize-none ${
                  errors.message 
                    ? 'border-rose-400 focus:border-rose-500' 
                    : 'border-gray-200 focus:border-primary dark:border-gray-800 dark:focus:border-primary'
                }`}
                placeholder="Tell me about your project..."
              />
              {errors.message && <p className="text-xs text-rose-500 mt-1">{errors.message}</p>}
            </div>

            {/* Submit button */}
            <button
              type="submit"
              disabled={status === 'sending'}
              className="w-full flex items-center justify-center space-x-2 bg-primary hover:bg-primary-hover text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-primary/20 hover:shadow-primary/30 transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {status === 'sending' ? (
                <>
                  <Loader2 className="animate-spin" size={18} />
                  <span>Sending Message...</span>
                </>
              ) : (
                <>
                  <Send size={18} />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
