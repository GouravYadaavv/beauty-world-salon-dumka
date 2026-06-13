import React from 'react';
import { Phone, MessageSquare, MapPin, Clock, ExternalLink, ShieldCheck, Heart } from 'lucide-react';

interface ContactFooterProps {
  onScrollToBooking: () => void;
  onScrollToServices: () => void;
  onScrollToPromise: () => void;
}

export default function ContactFooter({ 
  onScrollToBooking, 
  onScrollToServices, 
  onScrollToPromise 
}: ContactFooterProps) {
  
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contact-section" className="bg-charcoal text-white pt-16 pb-12 scroll-mt-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Info Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-12 border-b border-white/[0.08]">
          
          {/* Logo, legacy and taglines (4 slots) */}
          <div className="lg:col-span-4 space-y-4">
            <h2 className="text-2xl font-serif font-black tracking-tight">Beauty World Salon</h2>
            <p className="text-white/60 text-xs sm:text-sm leading-relaxed">
              Dumka’s favorite family salon since 2015. Offering premium facials, haircuts, waxing, classic grooming, and event makeover services at highly pocket-friendly rates.
            </p>
            <div className="flex items-center gap-1.5 text-xs text-rose-pastel-dark font-bold bg-white/[0.04] p-3 rounded-xl border border-white/[0.06] inline-block">
              <ShieldCheck className="w-4 h-4 text-rose-pastel-dark" />
              <span>10+ Years Trust • Branded Cosmetics</span>
            </div>
          </div>

          {/* Contact Actions (4 slots) */}
          <div className="lg:col-span-4 space-y-6">
            <h3 className="text-xs uppercase tracking-widest font-bold text-white/50">Location & Desk Hours</h3>
            
            <div className="space-y-4 text-sm text-white/80">
              
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-rose-pastel-dark flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white">Dharmasthan Road Branch:</strong>
                  <span className="text-xs text-white/70">
                    Opposite Dharmasthan Temple, Dharmasthan Road, Dumka, Jharkhand - 814101
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-rose-pastel-dark flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="block text-white">Opening timings:</strong>
                  <span className="text-xs text-white/70 block">Monday to Sunday (All days open)</span>
                  <span className="text-xs text-rose-pastel-dark font-bold">09:00 AM — 08:30 PM</span>
                </div>
              </div>

            </div>
          </div>

          {/* Live Call to Booking (4 slots) */}
          <div className="lg:col-span-4 space-y-6">
            <h3 className="text-xs uppercase tracking-widest font-bold text-white/50">Instant Booking Gate</h3>
            
            <p className="text-xs text-white/60 leading-relaxed">
              Skip the weekend queue! Connect with our polite reception desk in one tap:
            </p>

            <div className="flex flex-col gap-3">
              
              <a
                id="footer-call-now"
                href="tel:+919431314141"
                className="w-full bg-rose-accent hover:bg-rose-accent/90 text-white text-xs font-bold py-3 px-5 rounded-xl flex items-center justify-center gap-2.5 transition-colors"
                title="Dial Beauty World Phone"
              >
                <Phone className="w-4 h-4 fill-white/10" />
                <span>Call +91 94313 14141</span>
              </a>

              <a
                id="footer-whatsapp-chat"
                href="https://api.whatsapp.com/send?phone=919431314141&text=Hello%20Beauty%20World%20Dumka!%20I%20am%20visiting%20your%20website%20and%20want%20to%20book%20a%20grooming%20or%20makeup%20session."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-3 px-5 rounded-xl flex items-center justify-center gap-2.5 transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-white" />
                <span>WhatsApp for Appointment</span>
              </a>

              <a
                id="footer-directions"
                href="https://maps.google.com/?q=Dharmasthan+Road+Dumka+Jharkhand"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-white/80 text-[11px] font-semibold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors"
              >
                <span>Google Map Directions</span>
                <ExternalLink className="w-3 h-3 text-white/40" />
              </a>

            </div>
          </div>

        </div>

        {/* Lower layout row with navigational links */}
        <div className="pt-10 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-white/40 font-medium">
          
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 sm:gap-6">
            <button 
              onClick={onScrollToPromise} 
              className="hover:text-rose-pastel-dark transition-colors cursor-pointer"
            >
              Our Promise
            </button>
            <button 
              onClick={onScrollToServices} 
              className="hover:text-rose-pastel-dark transition-colors cursor-pointer"
            >
              Services Rate List
            </button>
            <button 
              onClick={onScrollToBooking} 
              className="hover:text-rose-pastel-dark transition-colors cursor-pointer"
            >
              Instant Booking Form
            </button>
          </div>

          <p className="text-center md:text-right">
            © {currentYear} Beauty World Dumka. Since 2015. All Rights Reserved. <br />
            <span className="text-[10px] text-white/20">Handcrafted lovingly with premium pocket-friendly value bounds in Dharmasthan Road.</span>
          </p>

        </div>

      </div>
    </footer>
  );
}
