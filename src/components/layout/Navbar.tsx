import React, { useState } from 'react';
import { Menu, X, ArrowRight, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { forceScrollTop, scrollToSection } from '@/lib/scroll';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { serviceLinks } from '@/data/servicePages';

const LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const navItemClass =
    'font-mono font-semibold text-[10px] uppercase tracking-[0.14em] leading-none transition-colors hover:text-blue text-ink inline-flex h-16 items-center';

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
    
    const targetId = href.replace('#', '');

    if (location.pathname !== '/') {
      navigate(`/${href}`);
      window.setTimeout(() => scrollToSection(targetId), 80);
      return;
    }

    scrollToSection(targetId);
  };

  const handleServiceLinkClick = () => {
    setServicesOpen(false);
    setIsOpen(false);
    setMobileServicesOpen(false);
    forceScrollTop();
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-paper border-b border-ink h-16 flex items-center">
      <div className="w-full px-4 md:px-8 lg:px-10 flex items-center justify-between h-full">
        
        {/* LOGO */}
        <a href="#home" onClick={(e) => handleScroll(e, '#home')} className="font-sans font-black text-[19px] tracking-tight relative z-50">
          <span className="text-ink">Design</span><span className="text-blue">Qure</span>
        </a>
        
        {/* DESKTOP NAV */}
        <nav className="hidden md:flex flex-1 justify-center items-center gap-6">
          {LINKS.slice(0, 3).map(link => {
            return (
              <a 
                key={link.href} 
                href={link.href}
                onClick={(e) => handleScroll(e, link.href)}
                className={cn(navItemClass)}
              >
                {link.label}
              </a>
            )
          })}
          <div
            className="relative h-16 flex items-center"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
            onKeyDown={(event) => {
              if (event.key === 'Escape') setServicesOpen(false);
            }}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((open) => !open)}
              onFocus={() => setServicesOpen(true)}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              className={cn(navItemClass, 'gap-1')}
            >
              Services <ChevronDown size={11} strokeWidth={3} className="relative top-px shrink-0" />
            </button>
            <div className="absolute left-1/2 top-full h-4 w-[270px] -translate-x-1/2" aria-hidden="true" />
            <div
              aria-hidden={!servicesOpen}
              className={cn(
                'absolute left-1/2 top-[calc(100%+16px)] w-[270px] -translate-x-1/2 bg-paper border-[2px] border-ink shadow-[6px_6px_0px_#050505] p-2 transition-opacity',
                servicesOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
              )}
            >
              {serviceLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={handleServiceLinkClick}
                  tabIndex={servicesOpen ? 0 : -1}
                  className="block font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-ink px-3 py-3 hover:bg-lime border-b border-ink/10 last:border-b-0 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          {LINKS.slice(3).map(link => {
            return (
              <a 
                key={link.href} 
                href={link.href}
                onClick={(e) => handleScroll(e, link.href)}
                className={cn(navItemClass)}
              >
                {link.label}
              </a>
            )
          })}
       <Link
            to="/blog"
            onClick={handleServiceLinkClick}
            className={cn(navItemClass)}
          >
            Blog
          </Link>
        </nav>

        {/* CTA & MOBILE TOGGLE */}
        <div className="flex items-center h-full">
          <a 
            href="#contact" 
            onClick={(e) => handleScroll(e, '#contact')}
            className="hidden md:flex items-center justify-center font-mono text-[10px] tracking-[0.08em] font-semibold uppercase bg-ink text-paper px-[22px] h-[32px] transition-transform hover:-translate-y-[2px]"
          >
            Start a Project <ArrowRight size={12} strokeWidth={3} className="ml-1" />
          </a>
          
          <button 
            className="md:hidden z-50 relative p-3 -mr-3"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* MOBILE NAV OVERLAY */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: "tween", duration: 0.2 }}
            className="fixed top-16 left-0 w-full bg-paper z-40 flex flex-col border-b border-ink overflow-hidden"
          >
            <nav className="flex flex-col w-full">
              {LINKS.slice(0, 3).map((link, index) => (
                <a 
                  key={link.href} 
                  href={link.href}
                  onClick={(e) => handleScroll(e, link.href)}
                  className={`font-mono text-base font-bold uppercase tracking-widest text-ink hover:text-blue w-full px-6 py-4 ${index !== 0 ? 'border-t border-ink/10' : ''}`}
                >
                  {link.label}
                </a>
              ))}
              <div className="border-t border-ink/10 px-6 py-3">
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((open) => !open)}
                  aria-expanded={mobileServicesOpen}
                  className="w-full font-mono text-base font-bold uppercase tracking-widest text-ink hover:text-blue py-2 flex items-center justify-between"
                >
                  Services <ChevronDown size={16} strokeWidth={3} className={cn('transition-transform', mobileServicesOpen && 'rotate-180')} />
                </button>
                {mobileServicesOpen && (
                  <div className="grid gap-2 pt-2">
                    {serviceLinks.map((link) => (
                      <Link
                        key={link.path}
                        to={link.path}
                        onClick={handleServiceLinkClick}
                        className="font-mono text-[13px] font-bold uppercase tracking-widest text-ink hover:text-blue w-full py-2"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              {LINKS.slice(3).map((link) => (
                <a 
                  key={link.href} 
                  href={link.href}
                  onClick={(e) => handleScroll(e, link.href)}
                  className="font-mono text-base font-bold uppercase tracking-widest text-ink hover:text-blue w-full px-6 py-4 border-t border-ink/10"
                >
                  {link.label}
                </a>
              ))}
              <div className="border-t border-ink w-full px-6 py-4 pb-6 bg-paper">
                <a 
                  href="#contact" 
                  onClick={(e) => handleScroll(e, '#contact')}
                  className="w-full flex items-center justify-center gap-2 font-mono text-[14px] font-bold uppercase text-paper bg-ink py-4 border border-ink hover:bg-lime hover:text-ink transition-colors"
                >
                  Start a Project <ArrowRight size={16} strokeWidth={3} />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
