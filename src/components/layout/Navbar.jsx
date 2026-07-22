import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sparkles } from 'lucide-react';
import Ticker from './Ticker';
import { Button } from '../ui/Button';
import AppointmentModal from '../ui/AppointmentModal';
import LogoImg from '../../assets/only_text.webp';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const location = useLocation();

  useEffect(() => {
    setIsLoading(true);
    setProgress(15);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) return prev;
        return prev + Math.random() * 15;
      });
    }, 300);

    const completeLoading = () => {
      setProgress(100);
      setTimeout(() => {
        setIsLoading(false);
        setTimeout(() => setProgress(0), 300);
      }, 400);
    };

    if (document.readyState === 'complete') {
      const timeout = setTimeout(completeLoading, 800);
      return () => {
        clearInterval(interval);
        clearTimeout(timeout);
      };
    } else {
      window.addEventListener('load', completeLoading);
      return () => {
        clearInterval(interval);
        window.removeEventListener('load', completeLoading);
      };
    }
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: "Director's Message", path: '/director' },
    { name: 'Happy Clients', path: '/clients' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <div className={`fixed top-0 left-0 right-0 z-[60] transition-transform duration-500 ease-in-out ${isScrolled ? '-translate-y-full' : 'translate-y-0'}`}>
        <Ticker />
      </div>

      <header 
        className={`fixed left-0 right-0 z-50 transition-all duration-500 ease-in-out border-b ${
          isScrolled 
            ? 'top-0 bg-white/80 backdrop-blur-xl border-gray-200/50 shadow-sm py-2' 
            : 'top-9 bg-white/60 backdrop-blur-md border-transparent py-3'
        }`}
      >
        <div className="container mx-auto px-4 md:px-8 max-w-8xl flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group relative z-50">
            <img src={LogoImg} alt="Shyvora" className="h-8 md:h-10 object-contain" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path}
                className={`relative text-sm tracking-[0.15em] font-medium transition-colors duration-300 group ${
                  location.pathname === link.path ? 'text-parlor-burgundy' : 'text-gray-600 hover:text-parlor-burgundy'
                }`}
              >
                {link.name}
                <span className={`absolute -bottom-2 left-0 h-0.5 bg-parlor-gold transition-all duration-300 ${
                  location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </Link>
            ))}
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-3 md:gap-5 relative z-50">
            <Link to="/membership" className="hidden md:block">
              <Button variant="outline" className="rounded-full px-6 border-parlor-gold text-parlor-gold hover:bg-parlor-gold hover:text-white transition-colors">
                Membership
              </Button>
            </Link>
            <Button 
              className="hidden md:inline-flex shadow-lg shadow-parlor-burgundy/20 hover:shadow-parlor-burgundy/40 rounded-full px-8" 
              onClick={() => setIsModalOpen(true)}
            >
              Book Appointment
            </Button>
            
            <button 
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full bg-white/50 backdrop-blur-sm border border-gray-200 text-gray-800 hover:bg-white transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Overlay */}
        <div className={`lg:hidden fixed top-0 left-0 w-full h-screen bg-white z-40 transition-transform duration-500 ease-in-out ${
          isMobileMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'
        }`}>
          <div className="container mx-auto px-4 h-full flex flex-col justify-center items-center">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path}
                className={`text-xl font-serif tracking-widest w-full text-center py-3 border-b border-gray-100 ${
                  location.pathname === link.path ? 'text-parlor-burgundy' : 'text-gray-800 hover:text-parlor-gold transition-colors'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-4 w-3/4 max-w-[260px] px-4 space-y-4">
              <Link to="/membership" onClick={() => setIsMobileMenuOpen(false)}>
                <Button variant="outline" className="w-full h-14 text-lg rounded-full border-parlor-gold text-parlor-gold hover:bg-parlor-gold hover:text-white transition-colors">
                  Membership
                </Button>
              </Link>
              <Button className="w-full h-14 text-lg rounded-full shadow-xl" onClick={() => { setIsModalOpen(true); setIsMobileMenuOpen(false); }}>
                Book Appointment
              </Button>
            </div>
          </div>
        </div>
        
        {/* Loading Indicator */}
        <div 
          className={`absolute bottom-0 left-0 h-[2px] bg-parlor-gold shadow-[0_0_12px_2px_rgba(212,175,55,0.8)] z-50 transition-all ease-out ${
            isLoading ? 'opacity-100 duration-300' : 'opacity-0 duration-500'
          }`}
          style={{ width: `${progress}%` }}
        />
      </header>

      <AppointmentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
}
