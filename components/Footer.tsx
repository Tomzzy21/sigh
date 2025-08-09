

import React from 'react';
import { LogoIcon, ArrowRightIcon, LinkedInIcon, TwitterIcon, FacebookIcon, InstagramIcon } from './Icons';

const footerNavLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About Us', href: '#about-us' },
  { name: 'Services', href: '#our-services' },
  { name: 'Our Work', href: '#our-work' },
  { name: 'Our Team', href: '#our-team' },
  { name: 'Contact', href: '#contact-us' },
];

const serviceLinks = [
    { name: 'EPC Solutions', href: '#our-services' },
    { name: 'Renewable Energy', href: '#our-services' },
    { name: 'Panel Manufacturing', href: '#our-services' },
    { name: 'Installation & Maintenance', href: '#our-services' },
];

const socialLinks = [
  { name: 'Facebook', icon: <FacebookIcon className="w-6 h-6" />, href: '#' },
  { name: 'Twitter', icon: <TwitterIcon className="w-6 h-6" />, href: '#' },
  { name: 'LinkedIn', icon: <LinkedInIcon className="w-6 h-6" />, href: '#' },
  { name: 'Instagram', icon: <InstagramIcon className="w-6 h-6" />, href: '#' },
];

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark text-text-light" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">Footer</h2>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top section with links and newsletter */}
        <div className="py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-12 xl:gap-8">
            
            {/* Column 1: Branding and Socials */}
            <div className="space-y-6">
              <a href="#" className="flex items-center gap-2">
                <LogoIcon className="h-8 w-8 text-primary" />
                <span className="text-2xl font-bold text-white">Cancal</span>
              </a>
              <p className="text-base leading-relaxed">
                Delivering world-class engineering solutions for a sustainable future.
              </p>
              <div className="flex space-x-4">
                {socialLinks.map((item) => (
                  <a key={item.name} href={item.href} className="text-text-light hover:text-primary transition-colors">
                    <span className="sr-only">{item.name}</span>
                    {item.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h3 className="text-base font-semibold text-white">Quick Links</h3>
              <ul className="mt-4 space-y-3">
                {footerNavLinks.map((item) => (
                  <li key={item.name}>
                    <a href={item.href} className="text-base hover:text-primary transition-colors">
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Services */}
            <div>
              <h3 className="text-base font-semibold text-white">Our Services</h3>
              <ul className="mt-4 space-y-3">
                {serviceLinks.map((item) => (
                  <li key={item.name}>
                    <a href={item.href} className="text-base hover:text-primary transition-colors">
                      {item.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 4: Newsletter */}
            <div>
              <h3 className="text-base font-semibold text-white">Stay Updated</h3>
              <p className="mt-4 text-base">
                Subscribe to our newsletter for the latest news and updates.
              </p>
              <form className="mt-4 flex items-center gap-2" onSubmit={(e) => e.preventDefault()}>
                <label htmlFor="email-address" className="sr-only">Email address</label>
                <input
                  type="email"
                  name="email-address"
                  id="email-address"
                  autoComplete="email"
                  required
                  className="appearance-none min-w-0 w-full bg-white/10 border border-white/20 rounded-md py-2 px-3 text-base text-white placeholder-text-light focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition"
                  placeholder="Enter your email"
                />
                <button
                  type="submit"
                  className="flex-shrink-0 inline-flex items-center justify-center p-2.5 bg-primary text-white font-semibold rounded-md hover:brightness-95 transition-all shadow-sm"
                  aria-label="Subscribe to newsletter"
                >
                  <ArrowRightIcon className="w-5 h-5" />
                </button>
              </form>
            </div>

          </div>
        </div>

        {/* Bottom bar with copyright */}
        <div className="border-t border-white/10 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-center sm:text-left">
            &copy; {new Date().getFullYear()} Cancal Engineering. All rights reserved.
          </p>
          <div className="flex items-center gap-x-6 text-sm">
             <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
             <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;