import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Work', id: 'projects' },
    { label: 'Journey', id: 'journey' },
    { label: 'Certifications', id: 'certifications' },
    { label: 'Highlights', id: 'achievements' },
    { label: 'Contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px', // Match active section when it covers center viewport
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    const sections = ['hero', 'about', 'skills', 'projects', 'journey', 'certifications', 'achievements', 'contact'];
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'glass-nav py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <button
          id="nav-logo"
          onClick={() => handleNavClick('hero')}
          className="flex items-center justify-center w-10 h-10 rounded-lg bg-navy-surface border border-white-off/10 hover:border-amber-warm/30 hover:scale-105 active:scale-95 transition-all duration-200"
        >
          <span className="font-sora font-extrabold text-amber-warm text-lg tracking-wider">
            SS
          </span>
        </button>

        {/* Desktop Navigation Links */}
        <nav id="desktop-nav" className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              id={`nav-link-${item.id}`}
              onClick={() => handleNavClick(item.id)}
              className={`font-jakarta text-xs tracking-widest uppercase font-medium relative py-2 transition-colors duration-300 ${
                activeSection === item.id ? 'text-amber-warm' : 'text-gray-muted hover:text-white-off'
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-amber-warm rounded-full active-nav-dot transition-all duration-300" />
              )}
            </button>
          ))}
        </nav>

        {/* Right CTA Button */}
        <div className="hidden md:block">
          <button
            id="nav-cta-contact"
            onClick={() => handleNavClick('contact')}
            className="font-jakarta text-xs tracking-widest uppercase font-semibold px-5 py-2.5 rounded-lg border border-lavender-soft/30 hover:border-lavender-soft hover:bg-lavender-soft/10 active:scale-95 transition-all duration-200"
          >
            Let's Build
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          id="mobile-menu-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden flex items-center justify-center p-2 rounded-lg text-gray-muted hover:text-white-off hover:bg-navy-surface transition-colors"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <div
        className={`md:hidden fixed top-[65px] left-0 right-0 bottom-0 bg-navy-deep/95 backdrop-blur-lg z-30 transition-transform duration-300 ease-in-out border-t border-white-off/5 ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full space-y-8 px-6 pb-20">
          {navItems.map((item) => (
            <button
              key={item.id}
              id={`mobile-nav-link-${item.id}`}
              onClick={() => handleNavClick(item.id)}
              className={`font-sora text-xl tracking-wider font-semibold transition-colors ${
                activeSection === item.id ? 'text-amber-warm' : 'text-gray-muted'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            id="mobile-nav-cta-contact"
            onClick={() => handleNavClick('contact')}
            className="w-full max-w-xs font-jakarta text-sm tracking-widest uppercase font-semibold py-3 rounded-lg border border-lavender-soft/50 bg-lavender-soft/10 text-white-off text-center"
          >
            Let's Build
          </button>
        </div>
      </div>
    </header>
  );
};
export default Navbar;
