import React, { useState, useRef } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import PromiseWidget from './components/PromiseWidget';
import ServiceCatalog from './components/ServiceCatalog';
import BookingForm from './components/BookingForm';
import WhyUs from './components/WhyUs';
import Testimonials from './components/Testimonials';
import ContactFooter from './components/ContactFooter';
import { FAQS } from './data';
import { HelpCircle, ChevronDown, ChevronUp, Sparkles, AlertCircle } from 'lucide-react';

export default function App() {
  // Global State for the Interactive Service Estimate & Appointment bag
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([]);
  
  // local state for FAQ Accordion
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);

  // References to handle smooth scrolling navigation
  const promiseRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const reviewsRef = useRef<HTMLDivElement>(null);
  const bookingRef = useRef<HTMLDivElement>(null);

  const scrollToRef = (ref: React.RefObject<HTMLDivElement | null>) => {
    if (ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Selection toggle logic
  const handleToggleService = (serviceId: string) => {
    setSelectedServiceIds((prev) => {
      if (prev.includes(serviceId)) {
        return prev.filter((id) => id !== serviceId);
      } else {
        return [...prev, serviceId];
      }
    });
  };

  const handleClearSelected = () => {
    setSelectedServiceIds([]);
  };

  const handleToggleFaq = (index: number) => {
    setOpenFaqIdx(openFaqIdx === index ? null : index);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F6] text-charcoal antialiased">
      
      {/* 1. Header (Sticky) */}
      <Header
        onScrollToPromise={() => scrollToRef(promiseRef)}
        onScrollToServices={() => scrollToRef(servicesRef)}
        onScrollToReviews={() => scrollToRef(reviewsRef)}
        onScrollToBooking={() => scrollToRef(bookingRef)}
      />

      {/* Main Container */}
      <main className="flex-grow">
        
        {/* 2. Hero Section */}
        <Hero
          onScrollToBooking={() => scrollToRef(bookingRef)}
          onScrollToServices={() => scrollToRef(servicesRef)}
        />

        {/* 3. Our Promise (10+ Year Legacy) */}
        <div ref={promiseRef} className="scroll-mt-18 sm:scroll-mt-20">
          <PromiseWidget />
        </div>

        {/* 4. Service Selection Catalog */}
        <div ref={servicesRef} className="scroll-mt-18 sm:scroll-mt-20">
          <ServiceCatalog
            selectedServiceIds={selectedServiceIds}
            onToggleService={handleToggleService}
            onScrollToBooking={() => scrollToRef(bookingRef)}
          />
        </div>

        {/* 5. Competitors Analysis (Why we are Dumka's favorite) */}
        <WhyUs />

        {/* 6. Testimonials (Client Reviews Slider & Submission) */}
        <div ref={reviewsRef} className="scroll-mt-18 sm:scroll-mt-20">
          <Testimonials />
        </div>

        {/* 7. Interactive Custom Scheduling Form & Price Estimation */}
        <div ref={bookingRef} className="scroll-mt-18 sm:scroll-mt-20">
          <BookingForm
            selectedServiceIds={selectedServiceIds}
            onToggleService={handleToggleService}
            onClearSelected={handleClearSelected}
          />
        </div>

        {/* 8. Elegant FAQ Accordion Section (Boosts digital conversion trust scores) */}
        <section id="faq-section" className="py-16 sm:py-20 bg-rose-pastel-light/10 border-t border-rose-pastel-medium/40">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            
            <div className="text-center mb-12">
              <span className="text-xs font-bold text-rose-accent uppercase bg-rose-pastel-medium px-3.5 py-1 rounded-full">
                COMMON INQUIRIES
              </span>
              <h2 id="faq-heading" className="text-2xl sm:text-4xl font-serif font-black text-charcoal mt-4 mb-2">
                Frequently Answered Questions
              </h2>
              <p className="text-charcoal-light text-sm sm:text-base">
                Got questions about our Dharmasthan Road parlor? We have compiled instant answers:
              </p>
            </div>

            <div className="space-y-4">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div 
                    key={idx}
                    id={`faq-item-${idx}`}
                    className="bg-white border border-rose-pastel-medium rounded-2xl overflow-hidden transition-all duration-200"
                  >
                    <button
                      id={`faq-toggle-${idx}`}
                      onClick={() => handleToggleFaq(idx)}
                      className="w-full flex items-center justify-between p-5 text-left font-bold text-charcoal text-xs sm:text-sm hover:bg-rose-pastel-light/20 transition-all cursor-pointer"
                    >
                      <span className="flex items-center gap-3">
                        <HelpCircle className="w-4 h-4 text-rose-accent flex-shrink-0" />
                        <span>{faq.question}</span>
                      </span>
                      {isOpen ? (
                        <ChevronUp className="w-4 h-4 text-rose-accent" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-rose-pastel-dark" />
                      )}
                    </button>
                    
                    {isOpen && (
                      <div id={`faq-answer-${idx}`} className="p-5 pt-0 text-xs sm:text-sm text-charcoal-light leading-relaxed border-t border-rose-pastel-light/50 bg-rose-pastel-light/10">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

          </div>
        </section>

      </main>

      {/* 9. Contact Section & Useful Links Footer */}
      <ContactFooter
        onScrollToPromise={() => scrollToRef(promiseRef)}
        onScrollToServices={() => scrollToRef(servicesRef)}
        onScrollToBooking={() => scrollToRef(bookingRef)}
      />

    </div>
  );
}
