import React, { useState } from 'react';
import { Mail, Send, CheckCircle2 } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../Icons';

export const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setLoading(true);
    // Simulate submission
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
      setFormState({ name: '', email: '', message: '' });
    }, 1200);
  };

  return (
    <section
      id="contact"
      className="min-h-screen flex items-center justify-center py-24 md:py-32 relative px-6 md:px-12 max-w-7xl mx-auto overflow-hidden"
    >
      {/* Background Soft Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-lavender-soft/5 to-amber-warm/5 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full radial-gradient bg-lavender-soft/10 blur-[120px] pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 w-full items-center relative z-10">
        
        {/* Left Column: Context & Social Links */}
        <div className="lg:col-span-5 flex flex-col items-start text-left space-y-8">
          <div className="inline-flex items-center space-x-2">
            <span className="h-[1px] w-8 bg-amber-warm" />
            <span className="font-jakarta text-xs tracking-[0.3em] font-semibold text-amber-warm uppercase">
              Get in Touch
            </span>
          </div>

          <h2 className="font-sora font-extrabold text-4xl sm:text-5xl text-white-off leading-tight tracking-tight">
            Have an idea?<br />
            Let’s build something <span className="text-gradient-amber">meaningful</span>.
          </h2>

          <p className="font-inter text-base text-gray-muted leading-relaxed">
            I’m always open to discussing machine learning integrations, frontend applications, creative interfaces, or academic collaborations.
          </p>

          {/* Contact Details Buttons */}
          <div className="flex flex-col space-y-4 w-full pt-4">
            <a
              href="mailto:sanket@example.com"
              id="contact-link-email"
              className="flex items-center space-x-4 p-4 rounded-xl bg-navy-surface/30 border border-white-off/5 hover:border-amber-warm/30 hover:bg-navy-surface/60 transition-all duration-300 group"
            >
              <div className="p-2.5 rounded-lg bg-navy-deep border border-white-off/5 group-hover:scale-105 transition-transform text-amber-warm">
                <Mail size={18} />
              </div>
              <div className="flex flex-col items-start">
                <span className="font-jakarta text-[10px] uppercase font-bold tracking-widest text-gray-muted">Email</span>
                <span className="font-sora text-sm text-white-off group-hover:text-amber-warm transition-colors">sanket@example.com</span>
              </div>
            </a>

            <a
              href="https://linkedin.com/in/SanketSharma"
              id="contact-link-linkedin"
              target="_blank"
              rel="noreferrer"
              className="flex items-center space-x-4 p-4 rounded-xl bg-navy-surface/30 border border-white-off/5 hover:border-lavender-soft/30 hover:bg-navy-surface/60 transition-all duration-300 group"
            >
              <div className="p-2.5 rounded-lg bg-navy-deep border border-white-off/5 group-hover:scale-105 transition-transform text-lavender-soft">
                <LinkedinIcon size={18} />
              </div>
              <div className="flex flex-col items-start">
                <span className="font-jakarta text-[10px] uppercase font-bold tracking-widest text-gray-muted">LinkedIn</span>
                <span className="font-sora text-sm text-white-off group-hover:text-lavender-soft transition-colors">linkedin.com/in/SanketSharma</span>
              </div>
            </a>

            <a
              href="https://github.com/SanketSharma"
              id="contact-link-github"
              target="_blank"
              rel="noreferrer"
              className="flex items-center space-x-4 p-4 rounded-xl bg-navy-surface/30 border border-white-off/5 hover:border-amber-warm/30 hover:bg-navy-surface/60 transition-all duration-300 group"
            >
              <div className="p-2.5 rounded-lg bg-navy-deep border border-white-off/5 group-hover:scale-105 transition-transform text-amber-warm">
                <GithubIcon size={18} />
              </div>
              <div className="flex flex-col items-start">
                <span className="font-jakarta text-[10px] uppercase font-bold tracking-widest text-gray-muted">GitHub</span>
                <span className="font-sora text-sm text-white-off group-hover:text-amber-warm transition-colors">github.com/SanketSharma</span>
              </div>
            </a>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className="lg:col-span-7">
          <div className="p-8 md:p-12 rounded-2xl bg-navy-surface/35 backdrop-blur-md border border-white-off/5 glow-lavender w-full">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center space-y-4 animate-fade-in">
                <div className="p-4 rounded-full bg-lavender-soft/10 text-lavender-soft mb-2">
                  <CheckCircle2 size={48} />
                </div>
                <h3 className="font-sora text-2xl font-bold text-white-off">
                  Message Sent!
                </h3>
                <p className="font-inter text-gray-muted max-w-sm">
                  Thank you for reaching out. I'll get back to you as soon as possible.
                </p>
                <button
                  id="contact-btn-reset"
                  onClick={() => setSubmitted(false)}
                  className="font-jakarta text-xs uppercase tracking-wider font-semibold py-2.5 px-6 rounded-lg border border-white-off/10 hover:border-amber-warm/30 hover:bg-white-off/5 transition-colors"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form id="contact-form" onSubmit={handleSubmit} className="space-y-6 text-left">
                {/* Name */}
                <div className="flex flex-col space-y-2">
                  <label htmlFor="form-name" className="font-jakarta text-xs font-bold uppercase tracking-widest text-gray-muted">
                    Name
                  </label>
                  <input
                    type="text"
                    id="form-name"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full bg-navy-deep/40 border border-white-off/10 rounded-lg py-3 px-4 text-white-off font-inter text-sm focus:outline-none focus:border-amber-warm/50 focus:ring-1 focus:ring-amber-warm/20 transition-all"
                    placeholder="Enter your name"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col space-y-2">
                  <label htmlFor="form-email" className="font-jakarta text-xs font-bold uppercase tracking-widest text-gray-muted">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="form-email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full bg-navy-deep/40 border border-white-off/10 rounded-lg py-3 px-4 text-white-off font-inter text-sm focus:outline-none focus:border-amber-warm/50 focus:ring-1 focus:ring-amber-warm/20 transition-all"
                    placeholder="Enter your email"
                  />
                </div>

                {/* Message */}
                <div className="flex flex-col space-y-2">
                  <label htmlFor="form-message" className="font-jakarta text-xs font-bold uppercase tracking-widest text-gray-muted">
                    Message
                  </label>
                  <textarea
                    id="form-message"
                    required
                    rows={5}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full bg-navy-deep/40 border border-white-off/10 rounded-lg py-3 px-4 text-white-off font-inter text-sm focus:outline-none focus:border-amber-warm/50 focus:ring-1 focus:ring-amber-warm/20 transition-all resize-none"
                    placeholder="What would you like to build?"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  id="contact-btn-submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center space-x-2 font-jakarta text-xs tracking-widest uppercase font-semibold py-4 rounded-lg bg-amber-warm text-navy-deep hover:bg-white-off disabled:opacity-55 active:scale-95 transition-all duration-200"
                >
                  {loading ? (
                    <span className="animate-pulse">Sending...</span>
                  ) : (
                    <>
                      <Send size={14} />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

      </div>
    </section>
  );
};
export default Contact;
