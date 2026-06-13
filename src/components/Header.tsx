import React, { useState } from 'react';
import { Star, Phone, MessageSquare, Menu, X, MapPin } from 'lucide-react';

interface HeaderProps {
  onScrollToBooking: () => void;
  onScrollToServices: () => void;
  onScrollToPromise: () => void;
  onScrollToReviews: () => void;
}

export default function Header({ 
  onScrollToBooking, 
  onScrollToServices, 
  onScrollToPromise, 
  onScrollToReviews 
}: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header id="app-header" className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-rose-pastel-medium shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 sm:h-20">
          
          {/* Logo & Reputation */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
            <a href="/" className="group" id="header-logo-link">
              <span className="text-xl sm:text-2xl font-serif font-bold tracking-tight text-charcoal group-hover:text-rose-accent transition-colors">
                Beauty World
              </span>
              <span className="block text-[10px] sm:inline sm:text-xs font-medium uppercase tracking-wider text-rose-accent sm:bg-rose-pastel-light sm:px-2 sm:py-0.5 sm:rounded-full sm:ml-2">
                Dumka
              </span>
            </a>
            
            {/* 4.8-Star Reputation Badge */}
            <div id="header-rating-badge" className="hidden xs:flex items-center gap-1 bg-amber-50 border border-amber-200/60 rounded-full px-2 py-0.5 mt-0.5">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span className="text-xs font-bold text-amber-800">4.8</span>
              <span className="text-[10px] text-amber-600 font-medium">(285+ Reviews)</span>
            </div>
          </div>

          {/* Nav Links (Desktop) */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-charcoal-light">
            <button 
              id="nav-btn-promise" 
              onClick={onScrollToPromise} 
              className="hover:text-rose-accent transition-colors cursor-pointer"
            >
              Our Promise
            </button>
            <button 
              id="nav-btn-services" 
              onClick={onScrollToServices} 
              className="hover:text-rose-accent transition-colors cursor-pointer"
            >
              Services
            </button>
            <button 
              id="nav-btn-reviews" 
              onClick={onScrollToReviews} 
              className="hover:text-rose-accent transition-colors cursor-pointer"
            >
              Reviews
            </button>
            <a 
              id="nav-link-location" 
              href="#contact-section" 
              className="hover:text-rose-accent transition-colors flex items-center gap-1"
            >
              <MapPin className="w-4 h-4 text-rose-accent" />
              Dharmasthan Road
            </a>
          </nav>

          {/* Action CTAs (Desktop) */}
          <div className="hidden sm:flex items-center gap-3">
            <a 
              id="header-cta-phone"
              href="tel:+919431314141" 
              className="flex items-center gap-2 border border-rose-pastel-dark/30 hover:border-rose-accent hover:bg-rose-pastel-light px-4 py-2 rounded-full text-xs font-semibold text-charcoal transition-all duration-200"
            >
              <Phone className="w-3.5 h-3.5 text-rose-accent" />
              <span>Call Us</span>
            </a>
            <button 
              id="header-cta-book"
              onClick={onScrollToBooking}
              className="bg-rose-accent hover:bg-rose-accent/90 text-white font-semibold text-xs px-5 py-2.5 rounded-full shadow-md shadow-rose-accent/10 transition-all duration-200 cursor-pointer"
            >
              Book Service
            </button>
          </div>

          {/* Hamburger Menu Toggler (Mobile) */}
          <div className="flex items-center md:hidden gap-2">
            <a 
              id="header-phone-mobile-shortcut"
              href="tel:+919431314141" 
              className="p-2 bg-rose-pastel-light rounded-full text-rose-accent"
              aria-label="Call salon"
            >
              <Phone className="w-4 h-4" />
            </a>
            <button
              id="header-menu-hamburger"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 text-charcoal hover:text-rose-accent transition-colors"
              aria-label="Toggle navigation menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isMenuOpen && (
        <div id="mobile-menu-drawer" className="md:hidden bg-white border-t border-rose-pastel-medium py-4 px-4 shadow-inner">
          <div className="grid gap-3 font-medium text-charcoal">
            <button 
              id="mobile-nav-promise"
              onClick={() => { onScrollToPromise(); setIsMenuOpen(false); }}
              className="text-left py-2 border-b border-rose-pastel-light hover:text-rose-accent"
            >
              Our Promise
            </button>
            <button 
              id="mobile-nav-services"
              onClick={() => { onScrollToServices(); setIsMenuOpen(false); }}
              className="text-left py-2 border-b border-rose-pastel-light hover:text-rose-accent"
            >
              Services & Pricing
            </button>
            <button 
              id="mobile-nav-reviews"
              onClick={() => { onScrollToReviews(); setIsMenuOpen(false); }}
              className="text-left py-2 border-b border-rose-pastel-light hover:text-rose-accent"
            >
              Reviews (285+)
            </button>
            <a 
              id="mobile-nav-location"
              href="#contact-section"
              onClick={() => setIsMenuOpen(false)}
              className="py-2 flex items-center gap-2 border-b border-rose-pastel-light text-rose-accent"
            >
              <MapPin className="w-4 h-4" />
              <span>Dharmasthan Road, Dumka</span>
            </a>
            <div className="grid grid-cols-2 gap-3 pt-2">
              <a 
                id="mobile-drawer-call"
                href="tel:+919431314141"
                className="flex items-center justify-center gap-2 bg-rose-pastel-light text-rose-accent border border-rose-pastel-dark/10 py-2.5 rounded-xl font-bold text-sm"
              >
                <Phone className="w-4 h-4" />
                Call Salon
              </a>
              <button 
                id="mobile-drawer-book"
                onClick={() => { onScrollToBooking(); setIsMenuOpen(false); }}
                className="bg-rose-accent text-white py-2.5 rounded-xl font-bold text-sm shadow-md shadow-rose-accent/10"
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
