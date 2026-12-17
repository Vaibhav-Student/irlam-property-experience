import heroIrlamHome from '../../shared/assets/hero_irlam_home.jpg';
import propSemiLiverpoolRd from '../../shared/assets/prop_semi_liverpool_rd.jpg';
import propAptIrlamLocks from '../../shared/assets/prop_apt_irlam_locks.jpg';
import propDetachedCadishead from '../../shared/assets/prop_detached_cadishead.jpg';
import areaIrlamCanal from '../../shared/assets/area_irlam_canal.jpg';
import areaCadisheadPark from '../../shared/assets/area_cadishead_park.jpg';
import propCommercialHighSt from '../../shared/assets/prop_commercial_high_st.jpg';

export const HERO_IMAGE = {
  src: heroIrlamHome,
  alt: 'Detached red-brick family home in Bodakdev at golden hour',
};

export const SEARCH_MODE_COUNTS = {
  Buy: 'Showing 42 residential homes for sale in Bodakdev & Satellite',
  Rent: 'Showing 19 residential properties to rent in Ahmedabad',
  Commercial: 'Showing 19 commercial sales & lettings in Ahmedabad, Gujarat',
};

export const FEATURED_PROPERTIES = [
  {
    id: 'prop-1',
    title: '4-Bed Victorian Semi-Detached',
    price: '₹3.25 Cr',
    status: 'For Sale',
    statusClass: 'bg-light-surface text-deep-navy border border-outline-variant',
    category: 'Semi-Detached',
    categoryClass: 'bg-accent-subtle text-on-accent-subtle',
    address: 'C.G. Road, Bodakdev, 380054',
    image: propSemiLiverpoolRd,
    imageAlt: '4-Bed Victorian Semi-Detached home on C.G. Road, Bodakdev',
    specs: [
      { icon: 'bed', label: '4 Beds' },
      { icon: 'bathtub', label: '2 Baths' },
      { icon: 'directions_car', label: 'Driveway' },
    ],
    footerMeta: 'Freehold • EPC C',
  },
  {
    id: 'prop-2',
    title: '2-Bed Canal-Side Apartment',
    price: '₹1.15 Lakh/month',
    status: 'To Rent',
    statusClass: 'bg-light-secondary text-light-on-secondary',
    category: 'Apartment',
    categoryClass: 'bg-secondary-tint text-on-secondary-tint',
    address: 'Sabarmati Riverfront, Wharfside, 380015',
    image: propAptIrlamLocks,
    imageAlt: '2-Bed Canal-Side Apartment at Sabarmati Riverfront',
    specs: [
      { icon: 'bed', label: '2 Beds' },
      { icon: 'bathtub', label: '2 Baths' },
      { icon: 'balcony', label: 'Balcony' },
    ],
    footerMeta: 'Part-Furnished • EPC B',
  },
  {
    id: 'prop-3',
    title: '4-Bed Modern Detached Home',
    price: '₹4.65 Cr',
    status: 'For Sale',
    statusClass: 'bg-light-surface text-deep-navy border border-outline-variant',
    category: 'Detached',
    categoryClass: 'bg-accent-subtle text-on-accent-subtle',
    address: 'South Bopal Road, Satellite, 380015',
    image: propDetachedCadishead,
    imageAlt: '4-Bed Modern Detached Home on South Bopal Road, Satellite',
    specs: [
      { icon: 'bed', label: '4 Beds' },
      { icon: 'bathtub', label: '3 Baths' },
      { icon: 'yard', label: 'Garden' },
    ],
    footerMeta: 'Freehold • EPC B',
  },
];

export const PROPERTY_CATEGORIES = [
  {
    title: 'Residential Properties for Sale',
    description: 'Family houses, bungalows, and modern apartments across Bodakdev & Satellite.',
    count: '42 listings',
    icon: 'home',
    iconBoxClass: 'bg-primary-tint text-deep-navy',
  },
  {
    title: 'Residential Properties to Rent',
    description: 'Quality managed homes and commuter flats close to Bodakdev Station.',
    count: '19 listings',
    icon: 'key',
    iconBoxClass: 'bg-secondary-tint text-deep-navy',
  },
  {
    title: 'Commercial Properties for Sale',
    description: 'Freehold retail premises, offices, and light industrial units.',
    count: '8 listings',
    icon: 'domain',
    iconBoxClass: 'bg-accent-subtle text-on-accent-subtle',
  },
  {
    title: 'Commercial Properties to Rent',
    description: 'High-street shops and serviced workspaces along C.G. Road.',
    count: '11 listings',
    icon: 'storefront',
    iconBoxClass: 'bg-primary-tint text-deep-navy',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    icon: 'location_city',
    title: 'Local Property Expertise',
    description: 'Specialist insight into Ahmedabad school catchments, rail links, and neighbourhood values.',
  },
  {
    icon: 'support_agent',
    title: 'Professional Support',
    description: 'Dedicated branch negotiators guiding you from initial viewing to key handover.',
  },
  {
    icon: 'manage_search',
    title: 'Easy Property Search',
    description: 'Instant filtering by budget, bedrooms, garden, parking, and commute radius.',
  },
  {
    icon: 'verified_user',
    title: 'Trusted Property Services',
    description: 'Accredited sales, lettings, and full landlord compliance management.',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    icon: 'search',
    title: 'Search Properties',
    description: 'Filter verified residential and commercial listings across Bodakdev and Satellite.',
  },
  {
    icon: 'floor',
    title: 'Explore Details',
    description: 'Review floor plans, high-resolution galleries, EPC ratings, and local maps.',
  },
  {
    icon: 'event_available',
    title: 'Book a Viewing',
    description: 'Choose a convenient date and time online with instant confirmation tracking.',
  },
  {
    icon: 'handshake',
    title: 'Complete Your Journey',
    description: 'Receive dedicated negotiation and progression support through to completion.',
  },
];

export const AREA_GUIDES = [
  {
    name: 'Bodakdev',
    description:
      "Direct 18-minute rail links to Ahmedabad Junction, Law Garden, and strong primary school catchments.",
    cta: 'Read Bodakdev Guide',
    image: areaIrlamCanal,
    imageAlt: 'Canal towpath and green parkland in Bodakdev',
  },
  {
    name: 'Satellite',
    description:
      'Welcoming village atmosphere, Thaltej walking trails, and spacious family semi-detached homes.',
    cta: 'Read Satellite Guide',
    image: areaCadisheadPark,
    imageAlt: 'Village green and parklands in Satellite',
  },
  {
    name: 'Nearby Locations',
    description:
      'Discover Chandkheda, Thaltej, and Hebatpur—all within easy reach of the Sardar Patel Ring Road.',
    cta: 'Explore Nearby Areas',
    image: propCommercialHighSt,
    imageAlt: 'Local high street shops and nearby communities',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      '"Our semi-detached on Judges Bungalow Road sold within ten days at full asking price. The team handled every viewing professionally and kept us updated weekly."',
    author: 'Anita & Rohan Desai',
    role: 'Home Sellers, Bodakdev Ahmedabad',
    badge: 'Verified Seller',
  },
  {
    quote:
      '"Moving my rental portfolio in Satellite to their full management service was seamless. Compliance checks, rent collection, and tenant care are effortless."',
    author: 'Rahul Mehta',
    role: 'Portfolio Landlord, Satellite',
    badge: 'Verified Landlord',
  },
];

export const LATEST_ARTICLES = [
  {
    meta: 'Market Insight • 14 May 2026',
    title: 'Bodakdev & Satellite Spring Property Market Report',
    summary:
      'Why commuter demand along the Ahmedabad–Liverpool rail corridor is driving steady Ahmedabad values.',
  },
  {
    meta: 'Landlord Guide • 04 May 2026',
    title: '2026 Landlord Compliance Checklist for Gujarat',
    summary:
      'Essential EPC, gas safety, and electrical inspection rules every local landlord should review.',
  },
  {
    meta: 'Buying Advice • 22 Apr 2026',
    title: "First-Time Buyer's Guide to Ahmedabad Neighbourhoods",
    summary:
      'Comparing Victorian terraces near C.G. Road with modern estates in Maninagar.',
  },
];
