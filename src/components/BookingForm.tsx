import React, { useState, useMemo } from 'react';
import { SERVICES } from '../data';
import { Service, BookingDetails } from '../types';
import { Calendar, Clock, User, Phone, CheckCircle, Smartphone, Send, AlertCircle, Sparkles, X, Gift } from 'lucide-react';

interface BookingFormProps {
  selectedServiceIds: string[];
  onToggleService: (serviceId: string) => void;
  onClearSelected: () => void;
}

export default function BookingForm({ 
  selectedServiceIds, 
  onToggleService,
  onClearSelected
}: BookingFormProps) {
  
  // Local Form state
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [appointmentDate, setAppointmentDate] = useState('');
  const [appointmentTime, setAppointmentTime] = useState('');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Selected Services List
  const selectedServices = useMemo(() => {
    return SERVICES.filter((s) => selectedServiceIds.includes(s.id));
  }, [selectedServiceIds]);

  // Pricing math
  const subtotal = useMemo(() => {
    return selectedServices.reduce((sum, s) => sum + s.price, 0);
  }, [selectedServices]);

  // High-converting incentive: 10% off if subtotal is >= ₹999!
  const isEligibleForDiscount = subtotal >= 999;
  const discountAmount = isEligibleForDiscount ? Math.round(subtotal * 0.1) : 0;
  const grandTotal = subtotal - discountAmount;

  // Available timeslots
  const timeSlots = [
    '09:30 AM', '10:30 AM', '11:30 AM', '12:30 PM', 
    '01:30 PM', '02:30 PM', '03:30 PM', '04:30 PM', 
    '05:30 PM', '06:30 PM', '07:30 PM'
  ];

  // Primary Action: Book via WhatsApp
  const handleBookWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validations
    if (!customerName.trim()) {
      setErrorMsg('Please enter your name.');
      return;
    }
    if (!customerPhone.trim() || customerPhone.length < 10) {
      setErrorMsg('Please enter a valid 10-digit phone number.');
      return;
    }
    if (!appointmentDate) {
      setErrorMsg('Please select a preferred date.');
      return;
    }
    if (!appointmentTime) {
      setErrorMsg('Please pick an appointment time.');
      return;
    }
    if (selectedServiceIds.length === 0) {
      setErrorMsg('Please select at least one beauty service to continue.');
      return;
    }

    setErrorMsg('');
    setIsSubmitted(true);

    // Dynamic WhatsApp copywritting message formatting
    const salonWhatsAppNumber = '919431314141'; // Placeholder real local format
    
    let servicesText = selectedServices.map((s, idx) => `${idx + 1}. ${s.name} (₹${s.price})`).join('\n');
    
    const promoNote = isEligibleForDiscount ? `\n🎁 Discount Applied: -₹${discountAmount} (10% Pack Offer)` : '';

    const textPayload = `Hello Beauty World Salon Dumka!\n\nI want to book an appointment:\n\n👤 *Customer Name:* ${customerName}\n📱 *Phone:* ${customerPhone}\n📅 *Preferred Date:* ${appointmentDate}\n⏰ *Time:* ${appointmentTime}\n\n🌸 *Services Chosen:* \n${servicesText}\n${promoNote}\n\n💰 *Total Estimated Price:* ₹${grandTotal}\n\n📝 *Notes:* ${specialInstructions || 'None'}\n\nKindly confirm my time. Thank you!`;

    // Format safe URL
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${salonWhatsAppNumber}&text=${encodeURIComponent(textPayload)}`;
    
    // Redirect securely
    window.open(whatsappUrl, '_blank');
  };

  const handleReset = () => {
    setCustomerName('');
    setCustomerPhone('');
    setAppointmentDate('');
    setAppointmentTime('');
    setSpecialInstructions('');
    onClearSelected();
    setIsSubmitted(false);
  };

  return (
    <section id="booking-widget-section" className="py-16 sm:py-24 bg-white scroll-mt-10">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Layout container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start bg-rose-pastel-light/10 border border-rose-pastel-medium p-4 sm:p-8 rounded-3xl shadow-sm">
          
          {/* Left Column: Form Intake (7 slots) */}
          <div className="lg:col-span-7">
            
            <div className="mb-6">
              <span className="text-xs font-bold text-rose-accent uppercase bg-white border border-rose-pastel-medium px-3 py-1 rounded-full inline-block mb-3">
                SECURE CONFIRMATION
              </span>
              <h2 id="booking-subheading" className="text-2xl sm:text-3xl font-serif font-black text-charcoal leading-tight">
                Instantly Reserve on WhatsApp
              </h2>
              <p className="text-charcoal-light text-xs sm:text-sm mt-1">
                Fill out your preferred date, and we will automatically format a reservation request for our staff. Instant and safe!
              </p>
            </div>

            {/* Error banner */}
            {errorMsg && (
              <div id="booking-error-banner" className="bg-rose-50 border border-rose-200 text-rose-accent text-xs p-3 rounded-xl flex items-center gap-2 mb-4">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Success state */}
            {isSubmitted ? (
              <div id="booking-success-message" className="bg-emerald-50 border border-emerald-100 p-6 rounded-2xl text-center space-y-4">
                <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif font-black text-charcoal text-xl">Booking Sent to WhatsApp!</h3>
                  <p className="text-xs text-charcoal-light mt-1 max-w-sm mx-auto">
                    We have redirected you to WhatsApp. If the tab did not open, click the button below to resume contact with our Dharmasthan Road desk.
                  </p>
                </div>
                <div className="flex flex-col gap-2 pt-2">
                  <button
                    onClick={() => {
                      const salonWhatsAppNumber = '919431314141';
                      let servicesText = selectedServices.map((s, idx) => `${idx + 1}. ${s.name} (₹${s.price})`).join('\n');
                      const textPayload = `Hello Beauty World Salon Dumka!\n\nI want to book an appointment (Retry):\n👤 *Customer Name:* ${customerName}\n📱 *Phone:* ${customerPhone}\n📅 *Date:* ${appointmentDate}\n⏰ *Time:* ${appointmentTime}\n🌸 *Services:* \n${servicesText}\n💰 *Total:* ₹${grandTotal}`;
                      window.open(`https://api.whatsapp.com/send?phone=${salonWhatsAppNumber}&text=${encodeURIComponent(textPayload)}`, '_blank');
                    }}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2.5 px-6 rounded-xl transition-colors"
                  >
                    Re-open WhatsApp
                  </button>
                  <button 
                    onClick={handleReset}
                    className="text-rose-accent text-xs font-bold underline cursor-pointer"
                  >
                    Start a New Estimate
                  </button>
                </div>
              </div>
            ) : (
              <form id="appointment-form" onSubmit={handleBookWhatsApp} className="space-y-4">
                
                {/* 1. Full name input */}
                <div>
                  <label htmlFor="input-customer-name" className="block text-xs font-bold text-charcoal mb-1">
                    Your Full Name <span className="text-rose-accent">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-rose-pastel-dark" />
                    <input
                      type="text"
                      id="input-customer-name"
                      required
                      placeholder="e.g. Shalini Roy"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-white text-xs sm:text-sm text-charcoal p-3 pl-10 border border-rose-pastel-medium rounded-xl focus:outline-none focus:ring-1 focus:ring-rose-accent focus:border-rose-accent"
                    />
                  </div>
                </div>

                {/* 2. Contact Phone number */}
                <div>
                  <label htmlFor="input-customer-phone" className="block text-xs font-bold text-charcoal mb-1">
                    Mobile Number (10-Digit WhatsApp) <span className="text-rose-accent">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-rose-pastel-dark" />
                    <input
                      type="tel"
                      id="input-customer-phone"
                      required
                      pattern="[0-9]{10}"
                      maxLength={10}
                      placeholder="e.g. 9431314141"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value.replace(/\D/g, ''))}
                      className="w-full bg-white text-xs sm:text-sm text-charcoal p-3 pl-10 border border-rose-pastel-medium rounded-xl focus:outline-none focus:ring-1 focus:ring-rose-accent focus:border-rose-accent"
                    />
                  </div>
                  <span className="text-[10px] text-charcoal-light/70 block mt-0.5">We will call this number to verify or schedule.</span>
                </div>

                {/* 3. Date & Time Picker grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  
                  <div>
                    <label htmlFor="input-appointment-date" className="block text-xs font-bold text-charcoal mb-1">
                      Preferred Date <span className="text-rose-accent">*</span>
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-rose-pastel-dark pointer-events-none" />
                      <input
                        type="date"
                        id="input-appointment-date"
                        required
                        min={new Date().toISOString().split('T')[0]}
                        value={appointmentDate}
                        onChange={(e) => setAppointmentDate(e.target.value)}
                        className="w-full bg-white text-xs sm:text-sm text-charcoal p-3 pl-10 border border-rose-pastel-medium rounded-xl focus:outline-none focus:ring-1 focus:ring-rose-accent focus:border-rose-accent"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="input-appointment-time" className="block text-xs font-bold text-charcoal mb-1">
                      Target Time Slot <span className="text-rose-accent">*</span>
                    </label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-rose-pastel-dark pointer-events-none" />
                      <select
                        id="input-appointment-time"
                        required
                        value={appointmentTime}
                        onChange={(e) => setAppointmentTime(e.target.value)}
                        className="w-full bg-white text-xs sm:text-sm text-charcoal p-3 pl-10 border border-rose-pastel-medium rounded-xl focus:outline-none focus:ring-1 focus:ring-rose-accent focus:border-rose-accent appearance-none cursor-pointer"
                      >
                        <option value="">-- Choose Slot --</option>
                        {timeSlots.map((slot) => (
                          <option key={slot} value={slot}>{slot}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                </div>

                {/* 4. Special instructions or styling note */}
                <div>
                  <label htmlFor="input-instructions" className="block text-xs font-bold text-charcoal mb-1">
                    Special Notes, Allergies or Specific Needs (Optional)
                  </label>
                  <textarea
                    id="input-instructions"
                    rows={2}
                    placeholder="e.g. Skin reacts to generic wax, please arrange herbal strip skin waxing / Looking for a specific Layer cut."
                    value={specialInstructions}
                    onChange={(e) => setSpecialInstructions(e.target.value)}
                    className="w-full bg-white text-xs sm:text-sm text-charcoal p-3 border border-rose-pastel-medium rounded-xl focus:outline-none focus:ring-1 focus:ring-rose-accent focus:border-rose-accent"
                  />
                </div>

                {/* Submit Actions */}
                <div className="pt-4 flex flex-col sm:flex-row gap-3">
                  
                  <button
                    type="submit"
                    id="btn-confirm-whatsapp"
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-6 rounded-xl shadow-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Open WhatsApp (Instant Book)</span>
                  </button>

                  <a
                    id="btn-telephone-book"
                    href="tel:+919431314141"
                    className="bg-white border border-rose-pastel-dark/30 text-charcoal hover:bg-rose-pastel-light/40 font-bold py-3.5 px-5 rounded-xl transition-all flex items-center justify-center gap-2"
                  >
                    <Smartphone className="w-4 h-4 text-rose-accent" />
                    <span>Or Call Instantly</span>
                  </a>

                </div>

                <p className="text-[10px] text-charcoal-light/75 text-center mt-2">
                  🛡️ No payment is captured online. Pay at the salon after you enjoy your transformation!
                </p>

              </form>
            )}

          </div>

          {/* Right Column: Dynamic Price Estimator Ticket (5 slots) */}
          <div className="lg:col-span-5 bg-white border border-rose-pastel-medium rounded-2xl p-5 sm:p-6 shadow-xs relative">
            
            {/* Ticket Header */}
            <div className="border-b border-dashed border-rose-pastel-dark/20 pb-4 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase font-extrabold tracking-widest text-rose-accent flex items-center gap-1">
                  <Gift className="w-3.5 h-3.5" />
                  Your Booking Ticket
                </span>
                <span className="text-[10px] font-mono text-charcoal-light/60">EST-2026</span>
              </div>
              <h3 className="font-serif font-black text-charcoal text-lg mt-1">Estimator & Discount</h3>
            </div>

            {/* List of custom selected services */}
            {selectedServices.length > 0 ? (
              <div className="space-y-3 max-h-56 overflow-y-auto mb-4 pr-1">
                {selectedServices.map((service) => (
                  <div key={service.id} className="flex items-center justify-between gap-3 text-xs">
                    <div className="flex-1">
                      <span className="font-bold text-charcoal block">{service.name}</span>
                      <span className="text-[10px] text-charcoal-light">{service.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-charcoal">₹{service.price}</span>
                      <button
                        onClick={() => onToggleService(service.id)}
                        className="text-rose-pastel-dark hover:text-rose-accent p-1 cursor-pointer"
                        title="Remove service"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-charcoal-light/70 space-y-2 border-b border-rose-pastel-light mb-4">
                <p className="text-xs font-semibold">Your selection is empty!</p>
                <p className="text-[10px]">
                  Click "Add to estimate" on any facial, haircut, or grooming option in the catalog above to view pricing and apply discounts.
                </p>
              </div>
            )}

            {/* Price Calculations */}
            <div className="space-y-2 text-xs border-b border-rose-pastel-light pb-4 mb-4">
              
              <div className="flex items-center justify-between">
                <span className="text-charcoal-light font-medium">Selected Count:</span>
                <span className="font-bold text-charcoal">{selectedServiceIds.length} Services</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-charcoal-light font-medium">Core Subtotal:</span>
                <span className="font-bold text-charcoal">₹{subtotal}</span>
              </div>

              {/* Special Promotion Display */}
              {subtotal > 0 && (
                <div className={`p-3 rounded-xl border flex items-start gap-2 ${
                  isEligibleForDiscount 
                    ? 'bg-emerald-50 border-emerald-100 text-emerald-800' 
                    : 'bg-amber-50/50 border-amber-100 text-amber-800'
                }`}>
                  <Gift className={`w-4 h-4 flex-shrink-0 mt-0.5 ${isEligibleForDiscount ? 'text-emerald-600' : 'text-amber-600'}`} />
                  <div>
                    {isEligibleForDiscount ? (
                      <>
                        <span className="font-bold block text-[11px]">10% Off Applied!</span>
                        <span className="text-[10px] text-emerald-700">Pocket-friendly package discount of <strong>₹{discountAmount}</strong> is yours!</span>
                      </>
                    ) : (
                      <>
                        <span className="font-bold block text-[11px]">10% Discount Coupon</span>
                        <span className="text-[10px] text-amber-700">Add <strong>₹{999 - subtotal}</strong> more to unlock an instant 10% discount on entire package!</span>
                      </>
                    )}
                  </div>
                </div>
              )}

            </div>

            {/* Total Highlight */}
            <div className="flex items-center justify-between text-base">
              <span className="font-serif font-black text-charcoal">Grand Total:</span>
              <span className="text-2xl font-serif font-black text-rose-accent">₹{grandTotal}</span>
            </div>

            {/* Trust highlights below ticket */}
            <div className="mt-4 pt-4 border-t border-rose-pastel-medium/40 bg-rose-pastel-light/20 -mx-5 -mb-5 p-4 rounded-b-2xl text-[10px] text-charcoal-light flex items-center justify-between gap-2">
              <span>📍 Opposite Dharmasthan</span>
              <span>🌟 4.8 Rating Guarantee</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
