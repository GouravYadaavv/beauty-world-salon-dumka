import React from 'react';
import { Star, ShieldCheck, Clock, Award, Sparkles, MapPin } from 'lucide-react';

interface HeroProps {
  onScrollToBooking: () => void;
  onScrollToServices: () => void;
}

export default function Hero({ onScrollToBooking, onScrollToServices }: HeroProps) {
  return (
    <section id="hero-section" className="relative overflow-hidden bg-gradient-to-b from-rose-pastel-light/80 via-white to-rose-pastel-light/20 pt-10 pb-16 sm:py-24 text-center">
      
      {/* Absolute Decorative Blobs for Ambient Beauty feeling */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-rose-200/20 blur-3xl rounded-full -z-10" />
      <div className="absolute -top-12 -right-12 w-64 h-64 bg-pink-100/30 blur-2xl rounded-full -z-10" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Established in 2015 Badge */}
        <div id="hero-badge" className="inline-flex items-center gap-2 bg-white border border-rose-pastel-dark/30 rounded-full px-4 py-1.5 mb-6 shadow-sm shadow-rose-100/50 animate-pulse-soft">
          <Sparkles className="w-4 h-4 text-rose-accent fill-rose-accent/20" />
          <span className="text-xs font-bold text-charcoal sm:tracking-wide">
            Dumka’s Trusted Premium Family Salon Since 2015
          </span>
        </div>

        {/* Hero Copy (Primary Value Proposition) */}
        <h1 id="hero-main-heading" className="text-4xl sm:text-6xl font-serif font-black text-charcoal tracking-tight leading-[1.1] mb-6">
          Where Trust Meets <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-accent via-pink-600 to-rose-accent bg-[length:200%_auto] animate-gradient font-serif">
            Transformation
          </span>
        </h1>

        <p id="hero-subtext" className="text-base sm:text-xl text-charcoal-light font-medium max-w-2xl mx-auto mb-8 leading-relaxed">
          Experience highly professional, <strong className="text-charcoal font-semibold text-rose-accent">pocket-friendly</strong> beauty care crafted with polite behavior, top-brand products, and 10+ years of customer adoration on <span className="font-semibold underline decoration-rose-pastel-dark underline-offset-4">Dharmasthan Road, Dumka</span>.
        </p>

        {/* CTA Button Block */}
        <div id="hero-cta-actions" className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <button
            id="hero-book-cta"
            onClick={onScrollToBooking}
            className="w-full sm:w-auto bg-rose-accent hover:bg-rose-accent/90 focus:ring-4 focus:ring-rose-200 text-white font-bold text-base px-8 py-4 rounded-full shadow-lg shadow-rose-accent/20 transition-all duration-200 cursor-pointer"
          >
            Book Your Service
          </button>
          
          <button
            id="hero-services-cta"
            onClick={onScrollToServices}
            className="w-full sm:w-auto bg-white hover:bg-rose-pastel-light/50 border border-rose-pastel-dark/30 text-charcoal font-semibold text-base px-8 py-4 rounded-full shadow-sm hover:shadow transition-all duration-200 cursor-pointer"
          >
            View Services & Prices
          </button>
        </div>

        {/* Horizontal Social Trust Metrics */}
        <div id="hero-trust-metrics" className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto pt-8 border-t border-rose-pastel-medium/80">
          
          <div className="flex flex-col items-center p-2 bg-white/40 rounded-xl">
            <span className="text-2xl sm:text-3xl font-serif font-black text-rose-accent">10+</span>
            <span className="text-xs font-semibold text-charcoal-light">Years of Legacy</span>
          </div>

          <div className="flex flex-col items-center p-2 bg-white/40 rounded-xl">
            <div className="flex items-center gap-1">
              <span className="text-2xl sm:text-3xl font-serif font-black text-rose-accent">4.8</span>
              <Star className="w-5 h-5 fill-amber-400 text-amber-400 -mt-2" />
            </div>
            <span className="text-xs font-semibold text-charcoal-light">Google Star Rating</span>
          </div>

          <div className="flex flex-col items-center p-2 bg-white/40 rounded-xl">
            <span className="text-2xl sm:text-3xl font-serif font-black text-rose-accent">285+</span>
            <span className="text-xs font-semibold text-charcoal-light">Happy Reviews</span>
          </div>

          <div className="flex flex-col items-center p-2 bg-white/40 rounded-xl">
            <span className="text-2xl sm:text-3xl font-serif font-black text-rose-accent">₹49+</span>
            <span className="text-xs font-semibold text-charcoal-light">Starting Price</span>
          </div>

        </div>

        {/* Trust Indicators bar */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-charcoal-light mt-8 font-medium">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            100% Certified Originals
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-4 h-4 text-rose-accent" />
            9:00 AM - 8:30 PM (Daily)
          </span>
          <span className="flex items-center gap-1">
            <MapPin className="w-4 h-4 text-rose-accent" />
            Opposite Dharmasthan, Dumka
          </span>
        </div>

      </div>
    </section>
  );
}
