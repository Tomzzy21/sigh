
import React, { useState, useEffect } from 'react';
import { LogoIcon, ArrowRightIcon, MenuIcon, CloseIcon } from './Icons';

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About Us', href: '#about-us' },
  { name: 'Services', href: '#our-services' },
  { name: 'Our Work', href: '#our-work' },
  { name: 'How It Works', href: '#how-it-works' },
  { name: 'Our Team', href: '#our-team' },
  { name: 'Contact', href: '#contact-us' },
];

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const originalStyle = window.getComputedStyle(document.body).overflow;
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = originalStyle;
    }
    return () => {
      document.body.style.overflow = originalStyle;
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const sections = navItems.map(item => document.getElementById(item.href.substring(1))).filter(Boolean);
  
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-30% 0px -70% 0px', threshold: 0 }
    );
  
    sections.forEach(section => {
      if (section) observer.observe(section);
    });
  
    return () => {
      sections.forEach(section => {
        if (section) observer.unobserve(section);
      });
    };
  }, []);

  const NavLinks: React.FC<{mobile?: boolean}> = ({ mobile = false }) => (
    <nav className={mobile ? "mt-12 flex flex-col gap-y-6" : "hidden lg:flex lg:gap-x-8"}>
      {navItems.map((item) => (
        <a
          key={item.name}
          href={item.href}
          onClick={() => isMenuOpen && setIsMenuOpen(false)}
          className={`transition-colors ${ mobile ? 'text-lg' : 'text-sm'} ${
            item.href.substring(1) === activeSection
              ? 'text-primary font-semibold'
              : `font-medium ${mobile ? 'text-text-body' : 'text-text-body'} hover:text-primary`
          }`}
        >
          {item.name}
        </a>
      ))}
    </nav>
  );

  const CtaButtons: React.FC<{mobile?: boolean}> = ({ mobile = false }) => (
     <div className={mobile ? "mt-12 flex flex-col gap-4" : "hidden lg:flex items-center gap-2"}>
        <button className={`border border-primary font-semibold text-primary rounded-full hover:bg-primary/10 transition-colors ${mobile ? 'w-full py-3 text-base' : 'px-5 py-2.5 text-sm'}`}>
          Get a Free Quote
        </button>
        <button className={`inline-flex items-center justify-center gap-3 bg-primary text-white font-semibold rounded-full hover:brightness-95 transition-all shadow-sm ${mobile ? 'w-full py-3 text-base' : 'pl-5 pr-1.5 py-1.5 text-sm'}`}>
          <span>Book a Consultation</span>
          <span className={`rounded-full p-1.5 block ${mobile ? '' : 'bg-white'}`}>
             <ArrowRightIcon className={`w-4 h-4 ${mobile ? 'text-white' : 'text-primary'}`} />
           </span>
        </button>
      </div>
  );


  return (
    <>
      <header className="sticky top-0 z-40 p-4 sm:p-6">
        <div className="bg-white/80 backdrop-blur-md rounded-full shadow-lg border border-stroke max-w-7xl mx-auto">
          <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
            <div className="flex-shrink-0">
              <a href="#" className="flex items-center gap-2">
                <LogoIcon className="h-8 w-8 text-primary" />
                <span className="text-2xl font-bold text-dark">Cancal</span>
              </a>
            </div>
            
            <NavLinks />
            <CtaButtons />
            
            <div className="lg:hidden">
              <button onClick={() => setIsMenuOpen(true)} className="p-2 rounded-md text-dark focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary" aria-label="Open main menu">
                <MenuIcon className="h-6 w-6" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Panel */}
      <div className={`fixed inset-0 z-50 transform ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'} transition-transform duration-300 ease-in-out lg:hidden`} role="dialog" aria-modal="true">
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)}></div>
        <div className="relative bg-white h-full w-full max-w-xs ml-auto p-6 flex flex-col">
          <div className="flex items-center justify-end">
            <button onClick={() => setIsMenuOpen(false)} className="p-2 rounded-md text-text-body hover:bg-stroke" aria-label="Close menu">
              <CloseIcon className="h-6 w-6" />
            </button>
          </div>
          
          <NavLinks mobile />
          <div className="mt-auto">
            <CtaButtons mobile />
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
