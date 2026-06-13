import { Service, Review, Advantage } from './types';

export const BRANDS_USED = [
  'L’Oréal Professionnel',
  'Lotus Herbals',
  'O3+',
  'VLCC',
  'Mac Cosmetics',
  'Vedic Line',
  'Streax Premium',
  'Maybelline New York'
];

export const SERVICES: Service[] = [
  // 1. Signature Facials & Skin (Expert Waxing & Clean-up)
  {
    id: 'skin-1',
    name: 'O3+ Premium Radiance Facial',
    category: 'skin',
    description: 'Our ultimate skin brightening treatment for instant tan-removal and bridal glow. Includes gentle massage.',
    price: 1199,
    duration: '60 mins',
    isPopular: true
  },
  {
    id: 'skin-2',
    name: 'Lotus Herbal Dewy Clean-Up',
    category: 'skin',
    description: 'Perfect for quick skin hydration, blackhead removal, and natural herbal refreshment.',
    price: 399,
    duration: '35 mins'
  },
  {
    id: 'skin-3',
    name: 'Vedic Gold Glow Facial',
    category: 'skin',
    description: 'Traditional gold-infused luxury creams to restore lost moisture, tighten pores, and add a heavy golden glow.',
    price: 749,
    duration: '45 mins'
  },
  {
    id: 'skin-4',
    name: 'Full Arms & Legs Waxing (Honey/Chocolate)',
    category: 'skin',
    description: 'Super-smooth, expert waxing with temperature control. Minimal pain, maximum hair removal from roots.',
    price: 349,
    duration: '40 mins',
    isPopular: true
  },
  {
    id: 'skin-5',
    name: 'Insta-Bright Charcoal Peel Mask',
    category: 'skin',
    description: 'Deep pore dirt extraction, oil control, and blackhead clearance using organic activated charcoal.',
    price: 199,
    duration: '20 mins'
  },

  // 2. Hair & Styling (Precision Cuts and Spa)
  {
    id: 'hair-1',
    name: 'Modern Precision Haircut & Styling',
    category: 'hair',
    description: 'Tailored layer, step, or bob cuts designed to suit your facial structure. Includes refreshing wash and blow-dry.',
    price: 199,
    duration: '30 mins',
    isPopular: true
  },
  {
    id: 'hair-2',
    name: 'L’Oréal Intenso Hair Spa',
    category: 'hair',
    description: 'Deep nourishing steam therapy to treat dry, frizzy hair, dandruff, and heavy hair-fall issues.',
    price: 549,
    duration: '45 mins',
    isPopular: true
  },
  {
    id: 'hair-3',
    name: 'Global Hair Coloring (Root Touch-Up)',
    category: 'hair',
    description: 'Authentic ammonia-free L’Oréal professional color block for safe and perfect seamless gray coverage.',
    price: 399,
    duration: '40 mins'
  },
  {
    id: 'hair-4',
    name: 'Streax Ultra-Silk Straightening',
    category: 'hair',
    description: 'Premium temporary smoothening therapy for silky, straight, bouncy locks that last up to 4-6 washes.',
    price: 899,
    duration: '90 mins'
  },

  // 3. Classic Grooming (Threading, Manicure, Pedicure)
  {
    id: 'grooming-1',
    name: 'Eyebrow Threading & Upper Lip (Rosewood)',
    category: 'grooming',
    description: 'Flawless eyebrow shaping by our veteran threading specialists. Gentle, quick, and highly precise.',
    price: 49,
    duration: '10 mins',
    isPopular: true
  },
  {
    id: 'grooming-2',
    name: 'Luxury Milk & Honey Pedicure',
    category: 'grooming',
    description: 'Warm bubble soak, dynamic exfoliation scrub, heel cleansing, and gentle massage with oil to soften feet.',
    price: 299,
    duration: '40 mins'
  },
  {
    id: 'grooming-3',
    name: 'Nail Art & Spa Manicure',
    category: 'grooming',
    description: 'Dead skin removal, relaxing finger massages, nail shaping, and choice of multi-color premium gel polish.',
    price: 249,
    duration: '30 mins'
  },

  // 4. Event Ready (Special Occasions & Bridal)
  {
    id: 'makeup-1',
    name: 'Elegant Party Sangeet / Reception Makeup',
    category: 'makeup',
    description: 'Waterproof, sweat-resistant, HD base makeup featuring gorgeous eyes, perfect contouring, and false lashes.',
    price: 1499,
    duration: '60 mins',
    isPopular: true
  },
  {
    id: 'makeup-2',
    name: 'Traditional Bridal Transformation Package',
    category: 'makeup',
    description: 'Complete royal bridal makeup (HD or Airbrush) customized to your lehenga. Includes draping, hair buns, and jewelry assistance.',
    price: 4999,
    duration: '180 mins'
  },
  {
    id: 'makeup-3',
    name: 'Socialite Light Makeup & Blowdry Styling',
    category: 'makeup',
    description: 'Subtle nude/dewy glow makeup paired with premium bouncy hair blowdry for casual family events and pujas.',
    price: 799,
    duration: '45 mins'
  }
];

export const TESTIMONIALS: Review[] = [
  {
    id: 'rev-1',
    name: 'Anjali Sharma',
    location: 'Babu Para, Dumka',
    rating: 5,
    text: 'I always come here for my O3+ facials and eyebrow shaping. The staff is incredibly polite, and they never rush through the service. Really pocket-friendly compared to overpriced salons!',
    date: '3 weeks ago',
    serviceReceived: 'O3+ Radiance Facial'
  },
  {
    id: 'rev-2',
    name: 'Pooja Rakshit',
    location: 'Rasikpur Road, Dumka',
    rating: 5,
    text: 'They did my reception makeup, and everyone in my family loved it! It was not cakey at all and looked natural. Highly recommend Beauty World for their humble behavior and professional styling.',
    date: '1 month ago',
    serviceReceived: 'Reception Makeup & Styling'
  },
  {
    id: 'rev-3',
    name: 'Meena Marandi',
    location: 'Dharmasthan Road, Dumka',
    rating: 5,
    text: 'Been a customer since 2016. Best salon in Dumka town for family hair spa and grooming. They maintain excellent hygiene, use single-use fresh towels, and standard company products.',
    date: '2 months ago',
    serviceReceived: 'L’Oréal Hair Spa & Pedicure'
  },
  {
    id: 'rev-4',
    name: 'Suhani Gupta',
    location: 'Tin Bazar, Dumka',
    rating: 4,
    text: 'Very professional haircuts! I showed them a picture of a layered step cut, and they matched it exactly. Also, the behavior of the sister at the reception is extremely warm and helpful.',
    date: '1 week ago',
    serviceReceived: 'Precision Haircut'
  }
];

export const BENEFITS: Advantage[] = [
  {
    id: 'b-1',
    title: 'Affordable Luxury',
    description: 'No hidden salon taxes or surprise charges. Enjoy high-quality, professional-brand cosmetics at rates that fit every budget perfectly.',
    iconName: 'Sparkles'
  },
  {
    id: 'b-2',
    title: 'Sanitized & Hygiene-Focused',
    description: 'We prioritize health above all. Fully sterilized scissors, single-use high-quality disposable sheets, and thorough cleanup before every service.',
    iconName: 'ShieldCheck'
  },
  {
    id: 'b-3',
    title: 'Consistent 4.8★ Legacy',
    description: 'Serving Dumka residents with love since 2015. 285+ actual Google reviews praising our polite, professional, and consistent work.',
    iconName: 'Award'
  },
  {
    id: 'b-4',
    title: 'Warm & Polite Staff',
    description: 'Our experienced beauty therapists listen patiently, suggest what fits your style, and deliver services with ultimate care and sweet nature.',
    iconName: 'Heart'
  }
];

export const FAQS = [
  {
    question: "Where is Beauty World Salon located in Dumka?",
    answer: "We are centrally located on Dharmasthan Road, right in the heart of Dumka town, Jharkhand. Our salon is easily accessible, and you'll find plenty of local transport right to our doorstep."
  },
  {
    question: "Do you accept walk-ins or is an appointment mandatory?",
    answer: "We absolutely welcome walk-ins! However, during weekend rushes, festival days, and wedding seasons, we highly recommend booking in advance here on our website to skip the wait."
  },
  {
    question: "Which brands do you use for skin and hair treatments?",
    answer: "We only use original, tested commercial brands including L’Oréal Professionnel, Lotus Herbals, VLCC, O3+, and Streax. No low-grade bulk chemical products."
  },
  {
    question: "Is there home service available for bridal makeup?",
    answer: "Yes, for bridal bookings, our makeup artists can travel to your home or wedding venue in and around Dumka. Please connect with us on WhatsApp to discuss details."
  }
];
