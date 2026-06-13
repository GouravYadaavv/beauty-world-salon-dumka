import React, { useState, useMemo } from 'react';
import { SERVICES } from '../data';
import { Service, ServiceCategory } from '../types';
import { Sparkles, Search, Check, Plus, ShoppingBag, Clock, Heart } from 'lucide-react';

interface ServiceCatalogProps {
  selectedServiceIds: string[];
  onToggleService: (serviceId: string) => void;
  onScrollToBooking: () => void;
}

export default function ServiceCatalog({ 
  selectedServiceIds, 
  onToggleService,
  onScrollToBooking
}: ServiceCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories: { value: ServiceCategory | 'all'; label: string; icon: string }[] = [
    { value: 'all', label: 'All Services', icon: '✨' },
    { value: 'skin', label: 'Face & Skin', icon: '👑' },
    { value: 'hair', label: 'Hair & Styling', icon: '💇' },
    { value: 'grooming', label: 'Classic Grooming', icon: '💅' },
    { value: 'makeup', label: 'Event-Ready Makeup', icon: '💄' }
  ];

  const filteredServices = useMemo(() => {
    return SERVICES.filter(service => {
      const matchesCategory = activeCategory === 'all' || service.category === activeCategory;
      const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            service.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  // Selected details count
  const bagTotalCount = selectedServiceIds.length;
  const bagTotalPrice = useMemo(() => {
    return SERVICES
      .filter(s => selectedServiceIds.includes(s.id))
      .reduce((sum, s) => sum + s.price, 0);
  }, [selectedServiceIds]);

  return (
    <section id="services-catalog-section" className="py-16 sm:py-24 bg-rose-pastel-light/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header content description */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 bg-rose-pastel-medium text-rose-accent px-3.5 py-1 rounded-full text-xs font-bold tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5 text-rose-accent" />
            DIGITAL RATE CARD
          </div>
          <h2 id="catalog-heading" className="text-3xl sm:text-5xl font-serif font-black text-charcoal mb-4">
            Choose Your Pamper Package
          </h2>
          <p className="text-charcoal-light text-base sm:text-lg">
            Compare our starting rates below. Select multiple services to build your customized booking estimate. No advanced payment is required!
          </p>
        </div>

        {/* Search and Category Control Bar */}
        <div className="bg-white p-4 rounded-3xl border border-rose-pastel-medium shadow-sm max-w-4xl mx-auto mb-10 flex flex-col md:flex-row gap-4 items-center justify-between">
          
          {/* Category Scroller Navigation */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => {
              const isSelected = activeCategory === cat.value;
              return (
                <button
                  key={cat.value}
                  id={`cat-tab-${cat.value}`}
                  onClick={() => setActiveCategory(cat.value)}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                    isSelected 
                      ? 'bg-rose-accent text-white shadow-sm shadow-rose-accent/15'
                      : 'bg-rose-pastel-light/40 text-charcoal-light hover:text-rose-accent hover:bg-rose-pastel-light/60'
                  }`}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Quick Search Filtering with ID */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-rose-pastel-dark absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              id="service-search-input"
              placeholder="Search facials, hair, spa..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-rose-pastel-light/30 text-xs sm:text-sm text-charcoal border border-rose-pastel-medium rounded-full py-2.5 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-rose-accent/40"
            />
          </div>

        </div>

        {/* Services Grid Display */}
        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map((service) => {
              const isAdded = selectedServiceIds.includes(service.id);
              return (
                <div 
                  key={service.id}
                  id={`service-card-${service.id}`}
                  className={`bg-white border rounded-3xl p-6 transition-all duration-300 relative flex flex-col justify-between hover:shadow-md ${
                    isAdded 
                      ? 'border-rose-accent/70 ring-1 ring-rose-accent/20 bg-rose-50/10' 
                      : 'border-rose-pastel-medium/80 hover:border-rose-pastel-dark/30'
                  }`}
                >
                  <div>
                    {/* Tags and Duration Badge */}
                    <div className="flex items-center justify-between mb-3 text-xs">
                      <span className="text-[10px] uppercase tracking-widest text-rose-accent bg-rose-pastel-light px-2.5 py-1 rounded-full font-bold">
                        {service.category === 'skin' ? 'Facial & Skin' :
                         service.category === 'hair' ? 'Hair & Spa' :
                         service.category === 'grooming' ? 'Classic Grooming' : 'Event Glow'}
                      </span>
                      <div className="flex items-center gap-1 text-charcoal-light font-medium">
                        <Clock className="w-3 h-3 text-rose-pastel-dark" />
                        <span>{service.duration}</span>
                      </div>
                    </div>

                    {/* Popular Star indicator */}
                    {service.isPopular && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md mb-2 border border-amber-100">
                        ⭐ Dumka Favorite
                      </span>
                    )}

                    {/* Title & Description of Services with ID */}
                    <h3 id={`service-title-${service.id}`} className="text-lg font-serif font-black text-charcoal mb-2 leading-tight">
                      {service.name}
                    </h3>
                    
                    <p className="text-charcoal-light text-xs sm:text-sm leading-relaxed mb-4">
                      {service.description}
                    </p>
                  </div>

                  {/* Pricing and Toggle Add to Bag block */}
                  <div className="pt-4 border-t border-rose-pastel-medium/40 flex items-center justify-between mt-auto">
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider font-bold text-charcoal-light">Pocket Rate</span>
                      <span className="text-xl font-serif font-black text-charcoal">₹{service.price}</span>
                    </div>

                    <button
                      id={`btn-toggle-service-${service.id}`}
                      onClick={() => onToggleService(service.id)}
                      className={`flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
                        isAdded 
                          ? 'bg-rose-accent text-white shadow-xs' 
                          : 'bg-rose-pastel-light text-rose-accent hover:bg-rose-accent hover:text-white'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Added to estimate</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add to estimate</span>
                        </>
                      )}
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-3xl border border-rose-pastel-medium my-4">
            <p className="text-charcoal-light text-sm font-medium">
              No services found matching your query. Try clearing your search filters.
            </p>
            <button 
              id="clear-search-btn"
              onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}
              className="text-rose-accent text-xs font-bold underline mt-2 hover:text-rose-accent/80"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* Float Active Booking Bag Widget */}
        {bagTotalCount > 0 && (
          <div 
            id="floating-estimate-bag"
            className="fixed bottom-6 right-6 z-40 max-w-sm bg-white border-2 border-rose-accent rounded-2xl shadow-xl shadow-rose-accent/10 p-4 animate-bounce-short flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-rose-pastel-light rounded-xl flex items-center justify-center text-rose-accent relative">
                <ShoppingBag className="w-5 h-5" />
                <span className="absolute -top-1.5 -right-1.5 bg-rose-accent text-white font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center">
                  {bagTotalCount}
                </span>
              </div>
              <div>
                <span className="block text-[10px] uppercase tracking-wider font-bold text-charcoal-light">Estimate Total</span>
                <span className="text-lg font-serif font-black text-rose-accent">₹{bagTotalPrice}</span>
              </div>
            </div>

            <button
              id="floating-cta-reserve"
              onClick={onScrollToBooking}
              className="bg-rose-accent hover:bg-rose-accent/90 text-white font-bold text-xs px-4 py-2.5 rounded-xl transition-colors cursor-pointer"
            >
              Confirm Appointment
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
