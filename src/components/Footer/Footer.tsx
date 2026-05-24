import React from 'react';
import { Mail, Heart } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../Icons';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white-off/5 bg-navy-deep/60 backdrop-blur-md py-12 px-6 md:px-12 relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
        
        {/* Left Side: Credits */}
        <div className="flex flex-col space-y-2">
          <button
            id="footer-logo"
            onClick={handleScrollToTop}
            className="font-sora font-extrabold text-xl text-white-off hover:text-amber-warm transition-colors self-center md:self-start"
          >
            Sanket Sharma
          </button>
          <p className="font-jakarta text-xs text-gray-muted tracking-wide">
            AI / ML Student • Galgotias University
          </p>
        </div>

        {/* Middle Side: Tagline */}
        <div className="flex items-center justify-center space-x-1.5 font-jakarta text-xs text-gray-muted">
          <span>Built with</span>
          <Heart size={10} className="text-amber-warm fill-amber-warm animate-pulse" />
          <span>and curiosity. &copy; {currentYear}</span>
        </div>

        {/* Right Side: Social links */}
        <div className="flex items-center space-x-4">
          <a
            href="https://github.com/SanketSharma"
            id="footer-link-github"
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg bg-navy-surface border border-white-off/5 text-gray-muted hover:text-white-off hover:border-amber-warm/30 transition-all duration-300"
            title="GitHub"
          >
            <GithubIcon size={16} />
          </a>
          <a
            href="https://linkedin.com/in/SanketSharma"
            id="footer-link-linkedin"
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-lg bg-navy-surface border border-white-off/5 text-gray-muted hover:text-white-off hover:border-lavender-soft/30 transition-all duration-300"
            title="LinkedIn"
          >
            <LinkedinIcon size={16} />
          </a>
          <a
            href="mailto:sanket@example.com"
            id="footer-link-email"
            className="p-2 rounded-lg bg-navy-surface border border-white-off/5 text-gray-muted hover:text-white-off hover:border-amber-warm/30 transition-all duration-300"
            title="Email"
          >
            <Mail size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
