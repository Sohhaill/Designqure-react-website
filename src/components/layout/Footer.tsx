import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { forceScrollTop, scrollToSection } from '@/lib/scroll';
import { serviceLinks } from '@/data/servicePages';

export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');

    if (location.pathname !== '/') {
      navigate(`/${href}`);
      window.setTimeout(() => scrollToSection(targetId), 80);
      return;
    }

    scrollToSection(targetId);
  };

  return (
    <footer className="bg-ink text-paper border-t border-lime py-16">
      <div className="container mx-auto px-4 md:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12">
          
          <div className="flex flex-col gap-6">
            <p className="font-display text-4xl md:text-5xl font-bold uppercase tracking-widest text-paper">
              DESIGNQURE
            </p>
            <div className="font-mono text-xs uppercase text-paper/50">
              <p>DesignQure © 2026.</p>
              <p>Built for brands with taste.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
            <nav className="grid grid-cols-2 gap-x-12 gap-y-4 font-mono text-xs font-bold uppercase tracking-widest">
              <a href="#home" onClick={(e) => handleScroll(e, '#home')} className="hover:text-lime transition-colors">Home</a>
              <a href="#work" onClick={(e) => handleScroll(e, '#work')} className="hover:text-lime transition-colors">Work</a>
              <a href="#process" onClick={(e) => handleScroll(e, '#process')} className="hover:text-lime transition-colors">Process</a>
              <a href="#about" onClick={(e) => handleScroll(e, '#about')} className="hover:text-lime transition-colors">About</a>
              <a href="#contact" onClick={(e) => handleScroll(e, '#contact')} className="hover:text-lime transition-colors">Contact</a>
            </nav>
            <nav className="grid gap-y-4 font-mono text-xs font-bold uppercase tracking-widest">
              <span className="text-paper/40">Services</span>
              {serviceLinks.map((link) => (
                <Link key={link.path} to={link.path} onClick={forceScrollTop} className="hover:text-lime transition-colors">
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

        </div>
      </div>
    </footer>
  );
}
