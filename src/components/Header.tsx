import { useState, useEffect } from 'react';
import { Phone, Mail, MapPin, Menu, X, Facebook, Clock, ShieldCheck } from 'lucide-react';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      {/* Top bar with core details */}
      <div className="bg-[#0D0D0D] border-b border-neutral-800 text-xs text-neutral-400 py-2 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <a href="tel:+19053548999" className="flex items-center gap-1.5 hover:text-[#FFFFFF] transition-colors">
              <Phone size={14} className="text-[#D9D9D9]" />
              <span>+1 (905) 354-8999</span>
            </a>
            <a href="mailto:platinumautomotiverepair@outlook.com" className="flex items-center gap-1.5 hover:text-[#FFFFFF] transition-colors">
              <Mail size={14} className="text-[#D9D9D9]" />
              <span>platinumautomotiverepair@outlook.com</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              <Clock size={13} className="text-[#D9D9D9]" />
              <span>Mon - Fri: 8:00 AM - 5:00 PM</span>
            </span>
            <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-950 text-emerald-400 border border-emerald-800">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mr-1 animate-pulse"></span>
              Open Now
            </span>
          </div>
        </div>
      </div>

      {/* Main sticky header */}
      <header className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#111111]/95 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.8)] border-b border-neutral-800 py-3' 
          : 'bg-[#111111] py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center">
          {/* Logo */}
          <div 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-neutral-900 border border-neutral-700 overflow-hidden group-hover:border-[#FFFFFF] transition-all duration-300">
              <span className="text-[#FFFFFF] font-display font-extrabold text-lg tracking-tighter">Pt</span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#FFFFFF]/10 to-transparent -translate-x-full group-hover:animate-shimmer" />
            </div>
            <div>
              <h1 className="font-display font-bold text-base tracking-wider leading-none text-white">
                PLATINUM
              </h1>
              <span className="text-[10px] tracking-[0.25em] text-[#D9D9D9] uppercase font-semibold">
                Automotive Repair
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-300">
            <button onClick={() => scrollToSection('about')} className="hover:text-white transition-colors cursor-pointer py-1.5 relative group">
              About Us
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#D9D9D9] transition-all duration-300 group-hover:w-full" />
            </button>
            <button onClick={() => scrollToSection('services')} className="hover:text-white transition-colors cursor-pointer py-1.5 relative group">
              Services
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#D9D9D9] transition-all duration-300 group-hover:w-full" />
            </button>
            <button onClick={() => scrollToSection('why-choose-us')} className="hover:text-white transition-colors cursor-pointer py-1.5 relative group">
              Why Choose Us
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#D9D9D9] transition-all duration-300 group-hover:w-full" />
            </button>
            <button onClick={() => scrollToSection('testimonials')} className="hover:text-white transition-colors cursor-pointer py-1.5 relative group">
              Reviews
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#D9D9D9] transition-all duration-300 group-hover:w-full" />
            </button>
            <button onClick={() => scrollToSection('faq')} className="hover:text-white transition-colors cursor-pointer py-1.5 relative group">
              FAQ
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#D9D9D9] transition-all duration-300 group-hover:w-full" />
            </button>
          </nav>

          {/* Contact CTAs */}
          <div className="hidden lg:flex items-center gap-4">
            <a 
              href="tel:+19053548999" 
              className="flex items-center gap-2 bg-neutral-900 border border-neutral-800 text-[#D9D9D9] py-2 px-4 rounded-md hover:bg-neutral-800 hover:border-neutral-700 hover:text-white transition-all duration-300 font-semibold text-xs uppercase tracking-wider"
            >
              <Phone size={14} />
              Call Hub
            </a>
            <button 
              onClick={() => scrollToSection('appointment')}
              className="bg-white text-black py-2 px-5 rounded-md hover:bg-[#D9D9D9] active:bg-white transition-all duration-300 font-bold text-xs uppercase tracking-wider"
            >
              Request Service
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="md:hidden flex items-center justify-center p-2 rounded-md bg-neutral-900 border border-neutral-800 text-[#D9D9D9] focus:outline-none focus:text-white"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div 
        className={`fixed inset-0 z-40 transition-all duration-500 bg-black/85 backdrop-blur-md md:hidden ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsOpen(false)}
      >
        <div 
          className={`absolute top-[108px] left-0 right-0 max-h-[80vh] overflow-y-auto bg-[#161616] border-b border-neutral-800 py-6 px-6 flex flex-col gap-6 shadow-[0_20px_40px_rgba(0,0,0,0.9)] transform transition-transform duration-500 ease-out ${
            isOpen ? 'translate-y-0' : '-translate-y-12'
          }`}
          onClick={(e) => e.stopPropagation()} // Prevent close on drawer card click
        >
          {/* Navigation link triggers */}
          <div className="flex flex-col gap-4 text-base font-semibold text-neutral-300">
            <button 
              onClick={() => scrollToSection('about')} 
              className="text-left py-2 border-b border-neutral-800/60 hover:text-white flex justify-between items-center text-[#D9D9D9]"
            >
              About Us
              <span className="text-xs text-neutral-500">→</span>
            </button>
            <button 
              onClick={() => scrollToSection('services')} 
              className="text-left py-2 border-b border-neutral-800/60 hover:text-white flex justify-between items-center text-[#D9D9D9]"
            >
              Services
              <span className="text-xs text-neutral-500">→</span>
            </button>
            <button 
              onClick={() => scrollToSection('why-choose-us')} 
              className="text-left py-2 border-b border-neutral-800/60 hover:text-white flex justify-between items-center text-[#D9D9D9]"
            >
              Why Choose Us
              <span className="text-xs text-neutral-500">→</span>
            </button>
            <button 
              onClick={() => scrollToSection('testimonials')} 
              className="text-left py-2 border-b border-neutral-800/60 hover:text-white flex justify-between items-center text-[#D9D9D9]"
            >
              Customer Reviews
              <span className="text-xs text-neutral-500">→</span>
            </button>
            <button 
              onClick={() => scrollToSection('faq')} 
              className="text-left py-2 border-b border-neutral-800/60 hover:text-white flex justify-between items-center text-[#D9D9D9]"
            >
              FAQs
              <span className="text-xs text-neutral-500">→</span>
            </button>
          </div>

          {/* Social and Quick Actions */}
          <div className="flex flex-col gap-3 py-4 border-t border-neutral-800/60">
            <a 
              href="tel:+19053548999" 
              className="flex justify-center items-center gap-2 bg-neutral-900 border border-neutral-800 text-[#D9D9D9] hover:bg-neutral-800 h-11 rounded-md text-sm font-semibold transition-all duration-300"
            >
              <Phone size={16} />
              Call Shop: +1 (905) 354-8999
            </a>
            <button 
              onClick={() => scrollToSection('appointment')}
              className="flex justify-center items-center bg-white text-black h-11 rounded-md text-sm font-bold transition-all duration-300 hover:bg-[#D9D9D9]"
            >
              Request Service Online
            </button>
          </div>

          <div className="flex justify-between items-center text-xs text-neutral-500 petra-credit">
            <span>7361 Pin Oak Dr, Niagara Falls</span>
            <a 
              href="https://www.facebook.com/profile.php?id=100088574655708" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Facebook size={14} />
              Facebook
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
