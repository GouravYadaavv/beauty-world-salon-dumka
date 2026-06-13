import React from 'react';
import { Sparkles, Shield, Award, Users, Smile, Check } from 'lucide-react';

export default function WhyUs() {
  const points = [
    {
      id: 'why-1',
      title: 'Affordable Luxury',
      description: 'We believe premium beauty therapies shouldn’t be a financial burden. Enjoy top-grade genuine salon products at rates structured to be gentle on your pockets.',
      features: ['Threading starts ₹49', 'Premium Hair Spa ₹549', 'No surprise hidden fees'],
      decorColor: 'from-pink-500 to-rose-400',
      icon: <Sparkles className="w-6 h-6 text-rose-accent" />
    },
    {
      id: 'why-2',
      title: 'Strict Hygiene & Care',
      description: 'Your health and safety is what we prioritize. No re-use of disposable items, surgical-grade sanitation of steel scissors, and high-frequency sterilization of brushes.',
      features: ['Autoclaved metal tools', 'Single-use fresh towels', 'Thorough seat sanitizing'],
      decorColor: 'from-emerald-500 to-teal-400',
      icon: <Shield className="w-6 h-6 text-emerald-600" />
    },
    {
      id: 'why-3',
      title: 'Consistent 4.8★ Results',
      description: '285+ authentic local reviews on Google highlight our consistent makeup, pristine layering, and warm patient posture. We take our high-rating reputation very seriously.',
      features: ['Dumka’s #1 rate score', 'Polite native therapists', 'Over 12,000 completed sessions'],
      decorColor: 'from-amber-500 to-yellow-400',
      icon: <Award className="w-6 h-6 text-amber-600" />
    }
  ];

  return (
    <section id="why-us-section" className="py-16 sm:py-24 bg-rose-pastel-light/10 border-t border-rose-pastel-medium/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Caption */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-rose-accent uppercase bg-rose-pastel-medium/70 px-3.5 py-1 rounded-full">
            DUMKA’S UNANIMOUS FAVORITE
          </span>
          <h2 id="why-us-heading" className="text-3xl sm:text-4xl font-serif font-black text-charcoal mt-4 mb-2">
            Why Dumka Trust ‘Beauty World’
          </h2>
          <p className="text-charcoal-light text-sm sm:text-base">
            We are honored to be named the most trusted and polite pocket-friendly family salon in Dumka town since 2015. Here is what makes us special:
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {points.map((point) => (
            <div 
              key={point.id} 
              id={point.id}
              className="bg-white border border-rose-pastel-medium rounded-3xl p-6 sm:p-8 hover:shadow-md transition-shadow relative flex flex-col justify-between"
            >
              <div>
                
                {/* Icon wrapper */}
                <div className="w-12 h-12 bg-rose-pastel-light/40 border border-rose-pastel-medium rounded-2xl flex items-center justify-center mb-6">
                  {point.icon}
                </div>

                <h3 className="text-xl font-serif font-black text-charcoal mb-3">
                  {point.title}
                </h3>

                <p className="text-charcoal-light text-xs sm:text-sm leading-relaxed mb-6">
                  {point.description}
                </p>

              </div>

              {/* Bullet highlights */}
              <ul className="space-y-2 border-t border-dashed border-rose-pastel-medium/50 pt-5 mt-4">
                {point.features.map((feat, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-xs font-bold text-charcoal-light">
                    <Check className="w-4 h-4 text-rose-accent flex-shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

            </div>
          ))}

        </div>

        {/* Localized stats trust board */}
        <div className="mt-16 bg-white border border-rose-pastel-medium rounded-3xl p-6 sm:p-8 text-center max-w-4xl mx-auto shadow-xs">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-rose-pastel-medium/80">
            
            <div className="pt-4 sm:pt-0">
              <span className="block text-3xl font-serif font-black text-rose-accent">98.5%</span>
              <span className="text-xs font-bold text-charcoal-light block mt-1 uppercase tracking-wider">Repeat Customer Rate</span>
            </div>

            <div className="pt-4 sm:pt-0">
              <span className="block text-3xl font-serif font-black text-rose-accent">285+ Verified</span>
              <span className="text-xs font-bold text-charcoal-light block mt-1 uppercase tracking-wider">Google Business Reviews</span>
            </div>

            <div className="pt-4 sm:pt-0">
              <span className="block text-3xl font-serif font-black text-rose-accent">100% Polite</span>
              <span className="text-xs font-bold text-charcoal-light block mt-1 uppercase tracking-wider">Customer Care Guarantee</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
