import React from 'react';
import { Award, Heart, CheckCircle2, Star, Sparkles } from 'lucide-react';

export default function PromiseWidget() {
  return (
    <section id="promise-section" className="py-16 sm:py-24 bg-white border-y border-rose-pastel-medium/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Legacy Information & Text Column */}
          <div className="space-y-6">
            
            <div className="inline-flex items-center gap-2 bg-rose-pastel-light text-rose-accent px-3.5 py-1 rounded-full text-xs font-bold tracking-wide">
              <Award className="w-3.5 h-3.5" />
              OUR 10+ YEAR DUMKA LEGACY
            </div>

            <h2 id="promise-heading" className="text-3xl sm:text-4xl font-serif font-black text-charcoal leading-tight">
              The ‘Beauty World’ Promise: <br />
              <span className="text-rose-accent italic font-serif">Where You are Treated Like Family</span>
            </h2>

            <p className="text-charcoal-light text-base sm:text-lg leading-relaxed font-normal">
              In 2015, we opened our doors on Dharmasthan Road with a simple dream: to provide high-end, hygienic premium beauty care that is accessible to every budget block in Dumka. Over the past decade, we have watched generations of clients walk in for a transformation and leave with full confidence.
            </p>

            <blockquote className="border-l-4 border-rose-accent bg-rose-pastel-light/40 py-3 pl-4 pr-3 round-r-lg">
              <p className="text-sm italic font-medium text-charcoal-light">
                "Dumka trusts us because we never compromise on products, and we never compromise on behavior. Polite staff and consistent results are what make us Beauty World."
              </p>
              <cite className="block text-xs font-bold text-rose-accent mt-2 uppercase tracking-widest">— The Founder, Beauty World Dumka</cite>
            </blockquote>

            <p className="text-charcoal-light text-sm">
              Whether you come in for a quick ₹49 threading, a hair spa hydration, or a royal bridal airbrush glow, you will experience the exact same warm hospitality, patient expertise, and genuine, top-of-the-line cosmetics.
            </p>

          </div>

          {/* Graphical Key Highlights Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            <div className="bg-rose-pastel-light/30 border border-rose-pastel-medium p-6 rounded-2xl shadow-sm hover:shadow transition-shadow">
              <div className="w-10 h-10 bg-white border border-rose-pastel-medium rounded-xl flex items-center justify-center text-rose-accent mb-4 shadow-sm">
                <Heart className="w-5 h-5 fill-rose-accent/10" />
              </div>
              <h3 className="font-serif font-extrabold text-charcoal text-lg mb-2">Unbelievably Polite Staff</h3>
              <p className="text-xs text-charcoal-light leading-relaxed">
                Our beauty practitioners undergo deep training in customer care. We listen to exactly what you want, maintain a peaceful space, and suggest styles patiently.
              </p>
            </div>

            <div className="bg-rose-pastel-light/30 border border-rose-pastel-medium p-6 rounded-2xl shadow-sm hover:shadow transition-shadow">
              <div className="w-10 h-10 bg-white border border-rose-pastel-medium rounded-xl flex items-center justify-center text-rose-accent mb-4 shadow-sm">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-extrabold text-charcoal text-lg mb-2">100% Genuine Brands Only</h3>
              <p className="text-xs text-charcoal-light leading-relaxed">
                No local bulk substitutes. Standard companies like L’Oréal, Lotus, VLCC, and O3+ are used directly from sealed packages.
              </p>
            </div>

            <div className="bg-rose-pastel-light/30 border border-rose-pastel-medium p-6 rounded-2xl shadow-sm hover:shadow transition-shadow">
              <div className="w-10 h-10 bg-white border border-rose-pastel-medium rounded-xl flex items-center justify-center text-rose-accent mb-4 shadow-sm">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-extrabold text-charcoal text-lg mb-2">Complete Autoclave Hygiene</h3>
              <p className="text-xs text-charcoal-light leading-relaxed">
                Surgical clean wipes, sanitizers, and autoclaved tweezers. Your face is safe with us. We replace hair towels after single use.
              </p>
            </div>

            <div className="bg-rose-pastel-light/30 border border-rose-pastel-medium p-6 rounded-2xl shadow-sm hover:shadow transition-shadow">
              <div className="w-10 h-10 bg-white border border-rose-pastel-medium rounded-xl flex items-center justify-center text-rose-accent mb-4 shadow-sm">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="font-serif font-extrabold text-charcoal text-lg mb-2">Trusted Bridal Authority</h3>
              <p className="text-xs text-charcoal-light leading-relaxed">
                With over a thousand bridal hairstyles and drapes since 2015, we are the first pick of Dumka brides for high-definition premium makeup.
              </p>
            </div>

          </div>

        </div>

        {/* Brand logos showcase row as requested */}
        <div className="mt-16 pt-8 border-t border-rose-pastel-medium/40 text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-light mb-6">
            Trusted Cosmetics Brands We Use Daily
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            {['L’Oréal Professionnel', 'Lotus Herbals', 'O3+ Gold', 'VLCC Professional', 'Mac Cosmetics', 'Streax Premium'].map((brand, idx) => (
              <span 
                key={idx} 
                className="text-sm font-semibold tracking-wide text-charcoal-light/60 bg-white px-3.5 py-1.5 rounded-lg border border-rose-pastel-medium/20 shadow-xs"
              >
                {brand}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
