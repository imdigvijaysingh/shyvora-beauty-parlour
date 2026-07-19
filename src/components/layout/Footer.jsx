import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, MapPin, Phone, Mail } from 'lucide-react';

const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

const FacebookIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const TwitterIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
  </svg>
);
import LogoImg from '../../assets/only_text.webp';

export default function Footer() {
  return (
    <footer className="bg-parlor-dark text-parlor-offwhite pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-8 max-w-8xl">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-y-12 gap-x-6 mb-12">
          {/* Brand */}
          <div className="space-y-4 col-span-2 lg:col-span-1 text-center md:text-left">
            <Link to="/" className="flex items-center justify-center md:justify-start gap-2 mb-6">
              <img src={LogoImg} alt="Shyvora" className="h-10 object-contain filter invert brightness-0" />
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Experience the pinnacle of beauty and relaxation. We blend classic techniques with modern aesthetics to reveal your most radiant self.
            </p>
            <div className="flex justify-center md:justify-start gap-4 pt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-parlor-gold transition-colors text-white">
                <InstagramIcon />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-parlor-gold transition-colors text-white">
                <FacebookIcon />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-parlor-gold transition-colors text-white">
                <TwitterIcon />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-xl mb-6 text-parlor-gold">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-gray-400 hover:text-white hover:translate-x-1 transition-all inline-block">Our Story</Link></li>
              <li><Link to="/director" className="text-gray-400 hover:text-white hover:translate-x-1 transition-all inline-block">Director's Message</Link></li>
              <li><Link to="/clients" className="text-gray-400 hover:text-white hover:translate-x-1 transition-all inline-block">Happy Clients</Link></li>
              <li><Link to="/membership" className="text-gray-400 hover:text-white hover:translate-x-1 transition-all inline-block">Membership</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white hover:translate-x-1 transition-all inline-block">Contact Us</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div className="text-right md:text-left">
            <h4 className="font-serif text-xl mb-6 text-parlor-gold">Our Services</h4>
            <ul className="space-y-3 flex flex-col items-end md:items-start">
              <li><Link to="/" className="text-gray-400 hover:text-white hover:translate-x-1 transition-all inline-block">Salon for Women</Link></li>
              <li><Link to="/" className="text-gray-400 hover:text-white hover:translate-x-1 transition-all inline-block">Spa for Women</Link></li>
              <li><Link to="/" className="text-gray-400 hover:text-white hover:translate-x-1 transition-all inline-block">HydraGlo Facials</Link></li>
              <li><Link to="/" className="text-gray-400 hover:text-white hover:translate-x-1 transition-all inline-block">Makeup & Styling</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 lg:col-span-1 text-center md:text-left">
            <h4 className="font-serif text-xl mb-6 text-parlor-gold">Get In Touch</h4>
            <ul className="space-y-4 flex flex-col items-center md:items-start">
              <li className="flex items-start gap-3 justify-center md:justify-start text-left">
                <MapPin className="w-5 h-5 text-parlor-gold shrink-0 mt-0.5" />
                <span className="text-gray-400 text-sm">123 Elegance Boulevard,<br />Fashion District, NY 10001</span>
              </li>
              <li className="flex items-center gap-3 justify-center md:justify-start text-left">
                <Phone className="w-5 h-5 text-parlor-gold shrink-0" />
                <span className="text-gray-400 text-sm">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3 justify-center md:justify-start text-left">
                <Mail className="w-5 h-5 text-parlor-gold shrink-0" />
                <span className="text-gray-400 text-sm">hello@shyvora.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Shyvora. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
