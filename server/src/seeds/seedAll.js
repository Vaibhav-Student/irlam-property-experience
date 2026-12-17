const dotenv = require('dotenv');
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../modules/users/User');
const Property = require('../modules/properties/Property');
const Viewing = require('../modules/bookings/Viewing');
const Valuation = require('../modules/bookings/Valuation');
const Enquiry = require('../modules/bookings/Enquiry');
const Content = require('../modules/content/Content');
const Settings = require('../modules/content/Settings');

dotenv.config();
if (!process.env.DEMO_PASSWORD || process.env.DEMO_PASSWORD.length < 12) throw new Error('Set DEMO_PASSWORD to at least 12 characters before seeding');

const AGENT = {
  name: 'Kavita Patel',
  phone: '+91 79 4890 4820',
  email: 'hello@irlamproperty.in',
  whatsapp: '+91 98765 44820',
};

const daysFromNow = (days, hour = 10) => {
  const d = new Date();
  d.setDate(d.getDate() + days);
  d.setHours(hour, 0, 0, 0);
  return d;
};

/* ---------------- Users (Indian demo accounts) ---------------- */
const USERS = [
  { name: 'Priya Sharma', email: 'priya.sharma@mail.co.in', phone: '+91 98765 43210', password: process.env.DEMO_PASSWORD, role: 'customer', isVerified: true },
  { name: 'Kavita Patel', email: 'admin@irlamproperty.in', phone: '+91 79 4890 4820', password: process.env.DEMO_PASSWORD, role: 'admin', isVerified: true },
  { name: 'Rahul Mehta', email: 'rahul.mehta@mail.co.in', phone: '+91 98765 40318', password: process.env.DEMO_PASSWORD, role: 'landlord', isVerified: true },
  { name: 'Anita Desai', email: 'anita.desai@mail.co.in', phone: '+91 98765 40527', password: process.env.DEMO_PASSWORD, role: 'landlord', isVerified: true },
  { name: 'Sneha Iyer', email: 'sneha.iyer@mail.co.in', phone: '+91 98765 40664', password: process.env.DEMO_PASSWORD, role: 'tenant', isVerified: true },
  { name: 'Arjun Nair', email: 'arjun.nair@mail.co.in', phone: '+91 98765 40771', password: process.env.DEMO_PASSWORD, role: 'tenant', isVerified: true },
];

async function upsertUser(data) {
  const existing = await User.findOne({ email: data.email });
  if (existing) {
    Object.assign(existing, data);
    await existing.save(); // password re-hashed by the pre-save hook
    return existing;
  }
  return User.create(data);
}

/* ---------------- Properties (16, Ahmedabad/Gujarat, prices in ₹) ---------------- */
// Image values are the local photo filenames in client/src/assets.
const PROPERTIES = [
  // --- Residential for sale ---
  {
    title: '4 BHK East-Facing Duplex near C.G. Road',
    slug: '4-bhk-east-facing-duplex-cg-road-bodakdev',
    description: 'A beautifully presented east-facing duplex near C.G. Road in Bodakdev. Vaastu-compliant layout with a sunlit living room, open modular kitchen opening to a landscaped deck balcony, four bedrooms and a modern family bathroom. Minutes from top schools, hospitals and the Sindhu Bhavan metro corridor.',
    price: 32500000, priceFrequency: 'total', listingType: 'residential-sale', propertyType: 'Semi-Detached',
    bedrooms: 4, bathrooms: 2, receptions: 2, areaSqFt: 1420, epcRating: 'C', tenure: 'Freehold', councilTaxBand: 'Not Applicable',
    address: { street: '214 C.G. Road', area: 'Bodakdev', city: 'Ahmedabad', postcode: '380054' },
    location: { type: 'Point', coordinates: [72.54, 23.03] },
    features: ['Covered Car Parking', 'Deck Balcony', 'Vaastu Compliant', 'Near C.G. Road Metro', 'Modular Kitchen', 'East Facing'],
    images: ['prop_semi_liverpool_rd.jpg', 'hero_irlam_home.jpg'], featured: true, agent: AGENT,
  },
  {
    title: '4 BHK Luxurious Villa on South Bopal Road',
    slug: '4-bhk-luxurious-villa-south-bopal-road',
    description: 'A substantial modern villa in a quiet South Bopal society. Open-plan kitchen and family lounge with garden-facing deck, principal suite with dressing area and en-suite, plus a double garage and generous parking. Catchment for popular South Bopal schools.',
    price: 46500000, priceFrequency: 'total', listingType: 'residential-sale', propertyType: 'Detached',
    bedrooms: 4, bathrooms: 3, receptions: 2, areaSqFt: 1880, epcRating: 'B', tenure: 'Freehold', councilTaxBand: 'Not Applicable',
    address: { street: '8 South Bopal Road', area: 'South Bopal', city: 'Ahmedabad', postcode: '380058' },
    location: { type: 'Point', coordinates: [72.5, 23.01] },
    features: ['Double Garage', 'Private Garden', 'Open-Plan Kitchen', 'En-suite', 'Utility Balcony', 'Society Clubhouse'],
    images: ['prop_detached_cadishead.jpg', 'hero_irlam_home.jpg'], featured: true, agent: AGENT,
  },
  {
    title: '3 BHK Detached Bungalow in Maninagar',
    slug: '3-bhk-detached-bungalow-maninagar',
    description: 'Chain-free detached bungalow offering single-level living in Maninagar. Three bedrooms, two living areas, a family room overlooking the south-facing garden and an integral garage. A rare opportunity minutes from nature trails and the Sabarmati riverfront.',
    price: 35000000, priceFrequency: 'total', listingType: 'residential-sale', propertyType: 'Bungalow',
    bedrooms: 3, bathrooms: 2, receptions: 2, areaSqFt: 1210, epcRating: 'C', tenure: 'Freehold', councilTaxBand: 'Not Applicable',
    address: { street: '31 Maninagar Road', area: 'Maninagar', city: 'Ahmedabad', postcode: '380008' },
    location: { type: 'Point', coordinates: [72.59, 22.99] },
    features: ['Family Room', 'Integral Garage', 'South-Facing Garden', 'Covered Parking', 'Chain Free'],
    images: ['hero_irlam_home.jpg', 'prop_detached_cadishead.jpg'], featured: false, agent: AGENT,
  },
  {
    title: '2 BHK Heritage-Style Home in Vastrapur',
    slug: '2-bhk-heritage-home-vastrapur',
    description: 'A charming two-bedroom home in the heart of Vastrapur with a small terrace garden, exposed brick accents and a cosy fireplace corner. Within walking distance of Vastrapur Lake, schools and cafés along the A57 corridor roads.',
    price: 24500000, priceFrequency: 'total', listingType: 'residential-sale', propertyType: 'Terraced',
    bedrooms: 2, bathrooms: 1, receptions: 1, areaSqFt: 820, epcRating: 'D', tenure: 'Freehold', councilTaxBand: 'Not Applicable',
    address: { street: '14 Vastrapur Road', area: 'Vastrapur', city: 'Ahmedabad', postcode: '380015' },
    location: { type: 'Point', coordinates: [72.53, 23.03] },
    features: ['Terrace Garden', 'Near Vastrapur Lake', 'Brick Accent Walls', 'Close to Cafés', 'Double Glazing'],
    images: ['prop_semi_liverpool_rd.jpg', 'area_cadishead_park.jpg'], featured: false, agent: AGENT,
  },
  // --- Residential to rent ---
  {
    title: '2 BHK Riverfront Apartment at Sabarmati Riverfront',
    slug: '2-bhk-riverfront-apartment-sabarmati',
    description: 'A stylish semi-furnished apartment overlooking the Sabarmati Riverfront. Open-plan living with balcony, two bedrooms and allocated stilt parking. Five minutes from the metro corridor — perfect for professionals working along the riverfront and S.G. Highway.',
    price: 115000, priceFrequency: 'pcm', listingType: 'residential-rent', propertyType: 'Apartment',
    bedrooms: 2, bathrooms: 2, receptions: 1, areaSqFt: 790, epcRating: 'B', tenure: 'N/A', depositAmount: 230000,
    availableFrom: daysFromNow(14),
    address: { street: 'Riverfront, Ashram Road', area: 'Bodakdev', city: 'Ahmedabad', postcode: '380009' },
    location: { type: 'Point', coordinates: [72.585, 23.02] },
    features: ['River View Balcony', 'Stilt Parking', 'Semi-Furnished', 'Near Metro Station', 'Lift Access', '24x7 Security'],
    images: ['prop_apt_irlam_locks.jpg'], featured: true, agent: AGENT,
  },
  {
    title: '3 BHK Semi-Detached Family Home for Rent',
    slug: '3-bhk-semi-detached-satellite-road',
    description: 'Well-maintained three-bedroom semi-detached home on Satellite Road available on an 11-month registered leave-and-licence agreement. Hall, breakfast kitchen, family bathroom and a private rear garden. Early application advised.',
    price: 145000, priceFrequency: 'pcm', listingType: 'residential-rent', propertyType: 'Semi-Detached',
    bedrooms: 3, bathrooms: 2, receptions: 1, areaSqFt: 1050, epcRating: 'C', tenure: 'N/A', depositAmount: 290000,
    availableFrom: daysFromNow(21),
    address: { street: '56 Satellite Road', area: 'Satellite', city: 'Ahmedabad', postcode: '380015' },
    location: { type: 'Point', coordinates: [72.52, 23.025] },
    features: ['Rear Garden', 'Covered Parking', 'Double Glazing', 'Close to Schools', 'Furnished Options Available'],
    images: ['prop_semi_liverpool_rd.jpg'], agent: AGENT,
  },
  {
    title: '1 BHK Modern Apartment near Law Garden',
    slug: '1-bhk-modern-apartment-law-garden',
    description: 'A compact one-bedroom apartment near Law Garden ideal for first-time renters and young professionals. Open-plan kitchen/living area, modern bathroom and secure cycle storage. Available immediately, unfurnished.',
    price: 85000, priceFrequency: 'pcm', listingType: 'residential-rent', propertyType: 'Apartment',
    bedrooms: 1, bathrooms: 1, receptions: 1, areaSqFt: 520, epcRating: 'B', tenure: 'N/A', depositAmount: 170000,
    address: { street: '3 Law Garden Road', area: 'Bodakdev', city: 'Ahmedabad', postcode: '380054' },
    location: { type: 'Point', coordinates: [72.56, 23.03] },
    features: ['Near Law Garden', 'Secure Cycle Storage', 'Unfurnished', 'Close to Metro'],
    images: ['prop_apt_irlam_locks.jpg'], agent: AGENT,
  },
  {
    title: '4 BHK Detached Home for Rent near Thaltej',
    slug: '4-bhk-detached-thaltej-road',
    description: 'Spacious four-bedroom detached rental close to the Thaltej trails and gardens. Two living areas, study, utility balcony and a large landscaped garden in a gated society. Family tenancy preferred.',
    price: 189500, priceFrequency: 'pcm', listingType: 'residential-rent', propertyType: 'Detached',
    bedrooms: 4, bathrooms: 2, receptions: 2, areaSqFt: 1640, epcRating: 'B', tenure: 'N/A', depositAmount: 379000,
    availableFrom: daysFromNow(30),
    address: { street: '22 Thaltej Road', area: 'Thaltej', city: 'Ahmedabad', postcode: '380059' },
    location: { type: 'Point', coordinates: [72.527, 23.04] },
    features: ['Large Garden', 'Study', 'Utility Balcony', 'Covered Parking', 'Gated Society'],
    images: ['prop_detached_cadishead.jpg'], featured: true, agent: AGENT,
  },
  // --- Commercial for sale ---
  {
    title: 'Freehold Retail Premises on C.G. Road',
    slug: 'freehold-retail-premises-cg-road-ahmedabad',
    description: 'Prime freehold retail unit on C.G. Road, Ahmedabad’s busiest shopping street. Ground-floor open retail space with rear storage and staff facilities. Suitable for a variety of retail or service uses (subject to permission).',
    price: 28500000, priceFrequency: 'total', listingType: 'commercial-sale', propertyType: 'Retail',
    bedrooms: 0, bathrooms: 1, receptions: 0, areaSqFt: 950, epcRating: 'C', tenure: 'Freehold',
    address: { street: '428 C.G. Road', area: 'Bodakdev', city: 'Ahmedabad', postcode: '380054' },
    location: { type: 'Point', coordinates: [72.555, 23.035] },
    features: ['High-Street Frontage', 'Rear Storage', 'Staff Facilities', 'Established Footfall'],
    images: ['prop_commercial_high_st.jpg'], featured: true, agent: AGENT,
  },
  {
    title: 'Office Suite at Law Garden Business Quarter',
    slug: 'office-suite-law-garden-road-ahmedabad',
    description: 'Self-contained office suite with five parking spaces near Law Garden. Open-plan workspace for up to eight desks, meeting room and pantry. Excellent road links to the Sardar Patel Ring Road expressway.',
    price: 17500000, priceFrequency: 'total', listingType: 'commercial-sale', propertyType: 'Office',
    bedrooms: 0, bathrooms: 1, receptions: 1, areaSqFt: 1200, epcRating: 'B', tenure: 'Freehold',
    address: { street: '9 Law Garden Road', area: 'Bodakdev', city: 'Ahmedabad', postcode: '380054' },
    location: { type: 'Point', coordinates: [72.56, 23.032] },
    features: ['5 Parking Spaces', 'Meeting Room', 'Ring Road Links', 'Fibre Broadband'],
    images: ['prop_commercial_high_st.jpg'], agent: AGENT,
  },
  {
    title: 'Light Industrial Unit, Sanand GIDC Estate',
    slug: 'light-industrial-unit-sanand-gidc',
    description: 'Well-located light industrial unit in the Sanand GIDC estate. Roller shutter access, three-phase power, office/mezzanine and a secure yard. Ideal for trade, storage or small manufacturing.',
    price: 32000000, priceFrequency: 'total', listingType: 'commercial-sale', propertyType: 'Industrial',
    bedrooms: 0, bathrooms: 1, receptions: 0, areaSqFt: 2400, epcRating: 'C', tenure: 'Freehold',
    address: { street: 'Unit 4, GIDC Phase 2', area: 'Sanand', city: 'Ahmedabad', postcode: '382110' },
    location: { type: 'Point', coordinates: [72.47, 22.99] },
    features: ['Roller Shutter Door', 'Three-Phase Power', 'Secure Yard', 'Mezzanine Office'],
    images: ['prop_commercial_high_st.jpg'], agent: AGENT,
  },
  {
    title: 'Development Land at Thaltej, Ahmedabad',
    slug: 'development-land-thaltej-ahmedabad',
    description: 'Approximately 0.8 acres of level development land on the edge of Thaltej with green views. Clear title with residential zoning — a rare opportunity in the fast-growing west Ahmedabad corridor (subject to approvals).',
    price: 18000000, priceFrequency: 'total', listingType: 'commercial-sale', propertyType: 'Land',
    bedrooms: 0, bathrooms: 0, receptions: 0, areaSqFt: 34848, epcRating: 'Exempt', tenure: 'Freehold',
    address: { street: 'Thaltej Road (Land)', area: 'Thaltej', city: 'Ahmedabad', postcode: '380059' },
    location: { type: 'Point', coordinates: [72.525, 23.041] },
    features: ['0.8 Acres', 'Level Plot', 'Green Views', 'Residential Zoning'],
    images: ['area_cadishead_park.jpg'], agent: AGENT,
  },
  // --- Commercial to rent ---
  {
    title: 'High-Street Shop to Let, C.G. Road',
    slug: 'high-street-shop-to-let-cg-road',
    description: 'High-street shop to let on C.G. Road with large display windows and a refitted interior. Suitable for retail, café or professional services. Available on a new 5-year registered lease.',
    price: 125000, priceFrequency: 'pcm', listingType: 'commercial-rent', propertyType: 'Retail',
    bedrooms: 0, bathrooms: 1, receptions: 0, areaSqFt: 800, epcRating: 'C', tenure: 'N/A', depositAmount: 250000,
    availableFrom: daysFromNow(10),
    address: { street: '412 C.G. Road', area: 'Bodakdev', city: 'Ahmedabad', postcode: '380054' },
    location: { type: 'Point', coordinates: [72.554, 23.034] },
    features: ['Large Display Windows', 'Refitted Interior', 'High Footfall', 'New 5-Year Lease'],
    images: ['prop_commercial_high_st.jpg'], featured: true, agent: AGENT,
  },
  {
    title: 'Serviced Office Suites at Riverfront Business Centre',
    slug: 'serviced-office-suites-riverfront-ahmedabad',
    description: 'Flexible serviced office suites overlooking the Sabarmati Riverfront. Suites for 2–10 desks with meeting rooms, virtual office options and on-site parking. Terms from three months, rent inclusive of maintenance and high-speed internet.',
    price: 95000, priceFrequency: 'pcm', listingType: 'commercial-rent', propertyType: 'Office',
    bedrooms: 0, bathrooms: 1, receptions: 1, areaSqFt: 650, epcRating: 'B', tenure: 'N/A', depositAmount: 190000,
    address: { street: 'Riverfront Business Centre, Ashram Road', area: 'Bodakdev', city: 'Ahmedabad', postcode: '380009' },
    location: { type: 'Point', coordinates: [72.583, 23.023] },
    features: ['Serviced Offices', 'Meeting Rooms', 'River Views', 'Parking', 'Flexible Terms'],
    images: ['prop_apt_irlam_locks.jpg'], agent: AGENT,
  },
  {
    title: 'Workshop Unit to Let, Satellite GIDC',
    slug: 'workshop-unit-to-let-satellite-gidc',
    description: 'Practical workshop unit with roller shutter, industrial power points and welfare facilities in the Satellite estate. Popular with trades and vehicle-related businesses. Minimum term 12 months.',
    price: 160000, priceFrequency: 'pcm', listingType: 'commercial-rent', propertyType: 'Industrial',
    bedrooms: 0, bathrooms: 1, receptions: 0, areaSqFt: 1800, epcRating: 'C', tenure: 'N/A', depositAmount: 320000,
    address: { street: 'Unit 7, Satellite Industrial Estate', area: 'Satellite', city: 'Ahmedabad', postcode: '380015' },
    location: { type: 'Point', coordinates: [72.515, 23.02] },
    features: ['Roller Shutter', 'Industrial Power', 'Welfare Facilities', 'Secure Estate'],
    images: ['prop_commercial_high_st.jpg'], agent: AGENT,
  },
  {
    title: 'Café Premises at Ahmedabad Junction Approach',
    slug: 'cafe-premises-ahmedabad-junction-station',
    description: 'Exciting café opportunity beside Ahmedabad Junction serving daily commuters. Fitted kitchen, 24 covers and a small terrace. Heavy daily footfall from train passengers and metro interchange.',
    price: 110000, priceFrequency: 'pcm', listingType: 'commercial-rent', propertyType: 'Retail',
    bedrooms: 0, bathrooms: 1, receptions: 0, areaSqFt: 720, epcRating: 'C', tenure: 'N/A', depositAmount: 220000,
    address: { street: 'Station Road', area: 'Maninagar', city: 'Ahmedabad', postcode: '380008' },
    location: { type: 'Point', coordinates: [72.598, 22.995] },
    features: ['Fitted Kitchen', '24 Covers', 'Terrace', 'Station Footfall'],
    images: ['prop_commercial_high_st.jpg'], agent: AGENT,
  },
];

async function upsertProperty(data) {
  const existing = await Property.findOne({ slug: data.slug });
  if (existing) {
    Object.assign(existing, data);
    await existing.save();
    return existing;
  }
  return Property.create(data);
}

/* ---------------- CMS Content (Indian context) ---------------- */
const CONTENTS = [
  {
    contentType: 'area-guide', title: 'Bodakdev Area Guide', slug: 'bodakdev-area-guide', category: 'Bodakdev',
    summary: 'Premium west-Ahmedabad neighbourhood along S.W. Patel Ring Road and C.G. Road.',
    body: 'Bodakdev is one of west Ahmedabad’s most sought-after residential pockets, centred on the S.G. Highway and C.G. Road corridors. Residents enjoy top-rated schools, multispeciality hospitals, metro connectivity and some of the city’s best cafés and retail. Wide internal roads, gated societies and proximity to the Sabarmati Riverfront make Bodakdev a first choice for families upgrading within Ahmedabad.',
    coverImage: 'area_irlam_canal.jpg', order: 1,
    highlights: ['S.G. Highway and C.G. Road retail corridors', 'Metro connectivity to east Ahmedabad & airport', 'Top schools and multispeciality hospitals', 'Sabarmati Riverfront promenade', 'Gated societies with clubhouses'],
  },
  {
    contentType: 'area-guide', title: 'Satellite & Vastrapur Area Guide', slug: 'satellite-vastrapur-area-guide', category: 'Satellite',
    summary: 'Established family neighbourhoods around Satellite, Vastrapur Lake and Judges Bungalow Road.',
    body: 'Satellite and Vastrapur form a mature, well-connected residential belt in west Ahmedabad. Vastrapur Lake gives the neighbourhood its evening hub, while Judges Bungalow Road and Satellite Road carry schools, banks and everyday retail. Families value the mix of independent houses, mid-rise societies and ready access to S.G. Highway offices.',
    coverImage: 'area_cadishead_park.jpg', order: 2,
    highlights: ['Vastrapur Lake evening hub', 'Judges Bungalow Road cafés and retail', 'Established schools and hospitals', 'Quick S.G. Highway office access', 'Mix of houses and gated societies'],
  },
  { contentType: 'faq', title: 'How do I book a site visit?', slug: 'how-do-i-book-a-viewing', category: 'Buying', body: 'Choose a property, click "Book a Viewing" and pick a date and time slot online, or call our Ahmedabad branch on +91 79 4890 4820. We confirm every request personally and will meet you at the property.', summary: 'Book online in under a minute or call the branch.', order: 1 },
  { contentType: 'faq', title: 'What deposit will I need to rent a home in Ahmedabad?', slug: 'rental-deposit-explained', category: 'Renting', body: 'Ahmedabad rentals typically carry a refundable security deposit of two to three months’ rent, with most agreements registered as leave-and-licence or notarised rent agreements as applicable. The first month’s rent is due before move-in; brokerage, if any, is agreed upfront.', summary: 'Usually 2–3 months’ rent as refundable deposit.', order: 2 },
  { contentType: 'faq', title: 'How much does a property valuation cost?', slug: 'valuation-cost-free', category: 'Selling', body: 'Our valuations are completely free and without obligation. A local specialist will visit your property, talk through recent Ahmedabad comparable sales and give you an honest asking-price recommendation.', summary: 'Free and without obligation.', order: 3 },
  { contentType: 'faq', title: 'What charges are payable when buying a home in Gujarat?', slug: 'registration-stamp-duty-gujarat', category: 'Buying', body: 'Budget for stamp duty (currently around 4.9% in Gujarat including registration charges for most residential purchases), registration fees, GST on under-construction purchases where applicable, and society transfer charges. We prepare a full cost sheet before you commit.', summary: 'Stamp duty, registration and GST where applicable — we prepare a full cost sheet.', order: 4 },
  { contentType: 'faq', title: 'Are your site visits and valuations really free?', slug: 'are-viewings-free', category: 'General', body: 'Yes. Site visits and market appraisals are free. Our brokerage is only payable on successful completion (sales) or tenancy start (rentals), and we always agree it with you in writing beforehand.', summary: 'Yes — visits and appraisals are free.', order: 5 },
  { contentType: 'faq', title: 'Which areas do you cover?', slug: 'areas-covered', category: 'General', body: 'We specialise in west Ahmedabad — Bodakdev, Satellite, Vastrapur, Bopal, Thaltej and Maninagar — and also assist across Gandhinagar and Sanand’s GIDC corridor.', summary: 'West Ahmedabad specialists, also covering Gandhinagar & Sanand.', order: 6 },
  {
    contentType: 'blog', title: 'Ahmedabad Property Market Report 2026', slug: 'ahmedabad-property-market-report-2026', category: 'Market Insight',
    summary: 'Metro expansion and the S.G. Highway corridor are driving steady west-Ahmedabad values.',
    body: '2026 has brought renewed momentum to west Ahmedabad. Family homes near Bodakdev and Satellite are achieving near asking prices, while riverfront apartments remain popular with first-time buyers. With metro connectivity and the Ring Road expressway, Ahmedabad continues to offer strong value compared with Mumbai and Bengaluru prices.',
    coverImage: 'hero_irlam_home.jpg', order: 1,
  },
  {
    contentType: 'blog', title: 'Landlord Compliance Checklist for Gujarat Rentals', slug: 'landlord-compliance-checklist-gujarat', category: 'Landlord Guide',
    summary: 'Police verification, registered agreements, society NOCs and tax basics every Ahmedabad landlord should know.',
    body: 'Staying compliant protects your property and your tenants. This year’s checklist covers tenant police verification, registered leave-and-licence agreements, society permissions for families/bachelors, deposit receipts and rental income tax basics. Our full management service tracks every renewal date for you.',
    coverImage: 'prop_apt_irlam_locks.jpg', order: 2,
  },
  {
    contentType: 'blog', title: "First-Time Buyer's Guide to Ahmedabad Neighbourhoods", slug: 'first-time-buyer-guide-ahmedabad', category: 'Buying Advice',
    summary: 'Comparing C.G. Road apartments with family homes in Satellite and Bopal.',
    body: 'For first-time buyers, location beats size every time. Apartments near C.G. Road put metro, offices and cafés on your doorstep, while family homes in Satellite and Bopal offer larger carpet areas and lower per-sq-ft prices. We compare down-payments, EMIs (including PMAY benefits where eligible) and resale prospects area by area.',
    coverImage: 'prop_semi_liverpool_rd.jpg', order: 3,
  },
  {
    contentType: 'blog', title: 'Selling in Ahmedabad: Five Preparation Tips That Add Value', slug: 'selling-in-ahmedabad-five-tips', category: 'Selling Advice',
    summary: 'From society-gate kerb appeal to decluttering the entrance — small changes, real value.',
    body: 'Presentation wins site visits. Refresh the main door and balcony, declutter the entrance, let in natural light and fix the small fittings buyers notice. Our branch team also offers free pre-sale staging advice and professional photography coordination for every mandate.',
    coverImage: 'prop_detached_cadishead.jpg', order: 4,
  },
  {
    contentType: 'testimonial', title: 'Anita & Rohan Desai', slug: 'anita-and-rohan-desai', category: 'Home Sellers, Bodakdev, Ahmedabad',
    summary: 'Our home sold within ten days at full asking price.',
    body: 'Our home near Judges Bungalow Road sold within ten days at full asking price. The team handled every site visit professionally and kept us updated weekly.',
    rating: 5, authorOrRole: 'Home Sellers, Bodakdev, Ahmedabad', order: 1,
  },
  {
    contentType: 'testimonial', title: 'Rahul Mehta', slug: 'rahul-mehta', category: 'Portfolio Landlord, Satellite, Ahmedabad',
    summary: 'Agreement, deposit and tenant care are effortless.',
    body: 'Moving my rental portfolio in Satellite to their full management service was seamless. Registered agreements, deposit handling and tenant care are effortless.',
    rating: 5, authorOrRole: 'Portfolio Landlord, Satellite, Ahmedabad', order: 2,
  },
  {
    contentType: 'testimonial', title: 'Meera Shah', slug: 'meera-shah', category: 'First-Time Buyer, Vastrapur, Ahmedabad',
    summary: 'They explained every step and never rushed us.',
    body: 'As a first-time buyer I had a hundred questions. The team explained every step, found us a home near Vastrapur Lake and negotiated a price we could afford. We collected the keys feeling genuinely looked after.',
    rating: 5, authorOrRole: 'First-Time Buyer, Vastrapur, Ahmedabad', order: 3,
  },
  {
    contentType: 'testimonial', title: 'Sneha Iyer', slug: 'sneha-iyer', category: 'Tenant, Riverfront, Ahmedabad',
    summary: 'Issues are dealt with the same day, every time.',
    body: 'Renting at the Riverfront through the agency has been effortless — the apartment was spotless at move-in and maintenance issues are dealt with the same day, every time.',
    rating: 5, authorOrRole: 'Tenant, Riverfront, Ahmedabad', order: 4,
  },
  {
    contentType: 'team', title: 'Kavita Patel', slug: 'kavita-patel', category: 'Branch Manager',
    summary: 'Branch Manager leading our Ahmedabad specialists.',
    body: 'Kavita has led the Ahmedabad branch for over a decade, valuing thousands of homes across west Ahmedabad and building a reputation for honest advice and achieved asking prices.',
    authorOrRole: 'Branch Manager', order: 1,
  },
  {
    contentType: 'team', title: 'Amit Verma', slug: 'amit-verma', category: 'Senior Property Negotiator',
    summary: 'Senior Negotiator covering sales visits across west Ahmedabad.',
    body: 'Amit knows every society, school catchment and metro station in west Ahmedabad. He handles site visits and negotiations from first appointment through to registration day.',
    authorOrRole: 'Senior Property Negotiator', order: 2,
  },
];

async function upsertContent(data) {
  const existing = await Content.findOne({ slug: data.slug, contentType: data.contentType });
  if (existing) {
    Object.assign(existing, data);
    await existing.save();
    return existing;
  }
  return Content.create(data);
}

/* ---------------- Seed run ---------------- */
async function seedAll() {
  await connectDB();
  console.log('\nSeeding "Irlam Local Property Experience" — Indian edition (idempotent)...\n');

  const users = {};
  for (const u of USERS) {
    users[u.email] = await upsertUser(u);
  }
  console.log(`Users: ${Object.keys(users).length} seeded/updated`);

  const properties = {};
  for (const p of PROPERTIES) {
    const landlordEmail =
      p.listingType.includes('rent') && p.slug.includes('riverfront-apartment')
        ? 'rahul.mehta@mail.co.in'
        : p.listingType.includes('rent') && p.slug.includes('satellite-road')
          ? 'rahul.mehta@mail.co.in'
          : p.listingType.includes('rent') && p.slug.includes('thaltej-road')
            ? 'anita.desai@mail.co.in'
            : undefined;
    const doc = await upsertProperty({
      ...p,
      landlord: landlordEmail ? users[landlordEmail]._id : undefined,
    });
    properties[p.slug] = doc;
  }
  console.log(`Properties: ${Object.keys(properties).length} seeded/updated`);

  for (const c of CONTENTS) {
    await upsertContent(c);
  }
  console.log(`Content: ${CONTENTS.length} seeded/updated`);

  // Priya's saved properties (C.G. Road duplex + Riverfront apartment)
  const priya = users['priya.sharma@mail.co.in'];
  const featured = properties['4-bhk-east-facing-duplex-cg-road-bodakdev'];
  const apt = properties['2-bhk-riverfront-apartment-sabarmati'];
  if (!priya.savedProperties.some((id) => String(id) === String(featured._id))) {
    priya.savedProperties.push(featured._id);
  }
  if (!priya.savedProperties.some((id) => String(id) === String(apt._id))) {
    priya.savedProperties.push(apt._id);
  }
  await priya.save();

  // Viewings (keyed by customer/guest + property + time slot so re-runs update)
  const viewingSeeds = [
    { customer: priya._id, property: featured._id, preferredDate: daysFromNow(3, 10), preferredTimeSlot: '10:00 – 10:30', viewingType: 'In-Person', notes: 'Interested in the deck balcony and modular kitchen.', status: 'Pending' },
    { customer: users['sneha.iyer@mail.co.in']._id, property: apt._id, preferredDate: daysFromNow(2, 14), preferredTimeSlot: '14:00 – 14:30', viewingType: 'In-Person', notes: 'Bringing employment proof documents.', status: 'Confirmed' },
    { customer: users['arjun.nair@mail.co.in']._id, property: properties['3-bhk-semi-detached-satellite-road']._id, preferredDate: daysFromNow(-7, 11), preferredTimeSlot: '11:00 – 11:30', viewingType: 'Video Call', status: 'Completed' },
    { guestDetails: { name: 'Vikram Joshi', email: 'vikram.joshi@mail.co.in', phone: '+91 98765 40201' }, property: properties['4-bhk-luxurious-villa-south-bopal-road']._id, preferredDate: daysFromNow(5, 13), preferredTimeSlot: '13:00 – 13:45', viewingType: 'In-Person', notes: 'Guest booking via website.', status: 'Pending' },
  ];
  for (const v of viewingSeeds) {
    const key = v.customer
      ? { customer: v.customer, property: v.property, preferredTimeSlot: v.preferredTimeSlot }
      : { 'guestDetails.email': v.guestDetails.email, property: v.property, preferredTimeSlot: v.preferredTimeSlot };
    const existing = await Viewing.findOne(key);
    if (existing) {
      Object.assign(existing, v);
      await existing.save();
    } else {
      await Viewing.create(v);
    }
  }
  console.log(`Viewings: ${viewingSeeds.length} seeded/updated`);

  // Valuations (keyed by email + address)
  const valuationSeeds = [
    { customer: priya._id, ownerName: 'Priya Sharma', email: priya.email, phone: priya.phone, address: '12 Judges Bungalow Road, Bodakdev', postcode: '380054', valuationType: 'Sale', propertyType: 'Semi-Detached', bedrooms: 3, preferredDate: daysFromNow(6, 9), notes: 'Considering upsizing within west Ahmedabad.', estimatedValueMin: 28000000, estimatedValueMax: 30000000, status: 'Scheduled' },
    { customer: users['rahul.mehta@mail.co.in']._id, ownerName: 'Rahul Mehta', email: 'rahul.mehta@mail.co.in', phone: '+91 98765 40318', address: '5 Law Garden Road, Bodakdev', postcode: '380054', valuationType: 'Letting', propertyType: 'Apartment', bedrooms: 1, estimatedValueMin: 140000, estimatedValueMax: 155000, status: 'Completed' },
    { ownerName: 'Sunita Patel', email: 'sunita.patel@mail.co.in', phone: '+91 98765 40445', address: '3 Thaltej Road, Thaltej', postcode: '380059', valuationType: 'Sale', propertyType: 'Detached', bedrooms: 4, notes: 'Requested via website valuation form.', status: 'New' },
  ];
  for (const v of valuationSeeds) {
    const existing = await Valuation.findOne({ email: v.email, address: v.address });
    if (existing) {
      Object.assign(existing, v);
      await existing.save();
    } else {
      await Valuation.create(v);
    }
  }
  console.log(`Valuations: ${valuationSeeds.length} seeded/updated`);

  // Enquiries (keyed by email + subject)
  const enquirySeeds = [
    { customer: priya._id, property: properties['4-bhk-luxurious-villa-south-bopal-road']._id, enquiryType: 'Property', name: 'Priya Sharma', email: priya.email, phone: priya.phone, subject: 'Question about South Bopal villa', message: 'Is there scope for a home extension at the rear, and what is the ownership/title situation?', status: 'Unread' },
    { enquiryType: 'Mortgage', name: 'Vikram Joshi', email: 'vikram.joshi@mail.co.in', phone: '+91 98765 40201', subject: 'Home loan advice for first purchase', message: 'I am a first-time buyer in Ahmedabad and would like home loan advice before booking more site visits.', status: 'Unread' },
    { customer: users['rahul.mehta@mail.co.in']._id, enquiryType: 'Landlord', name: 'Rahul Mehta', email: 'rahul.mehta@mail.co.in', phone: '+91 98765 40318', subject: 'Full management for Satellite terrace', message: 'Interested in your full management service for a three-bedroom home in Satellite.', status: 'Replied', adminReply: 'Thanks Rahul — Kavita will call you tomorrow with management fees and the compliance checklist.' },
    { customer: users['sneha.iyer@mail.co.in']._id, property: apt._id, enquiryType: 'Tenant', name: 'Sneha Iyer', email: 'sneha.iyer@mail.co.in', phone: '+91 98765 40664', subject: 'Riverfront apartment — move-in date', message: 'Could I move in from the 1st of next month if my documents verify this week?', status: 'In Progress' },
  ];
  for (const e of enquirySeeds) {
    const existing = await Enquiry.findOne({ email: e.email, subject: e.subject });
    if (existing) {
      Object.assign(existing, e);
      await existing.save();
    } else {
      await Enquiry.create(e);
    }
  }
  console.log(`Enquiries: ${enquirySeeds.length} seeded/updated`);

  // Agency settings (singleton)
  const settingsData = {
    agencyName: 'Irlam Local Property Experience',
    branchAddress: 'C.G. Road, Bodakdev, Ahmedabad, Gujarat 380054',
    phone: '+91 79 4890 4820',
    email: 'hello@irlamproperty.in',
    whatsappNumber: '+91 98765 44820',
    openingHours: 'Mon–Sat 10:00am–7:00pm · Sun Closed',
    socialLinks: {
      facebook: 'https://facebook.com/irlamlocalproperty',
      instagram: 'https://instagram.com/irlamlocalproperty',
      linkedin: 'https://linkedin.com/company/irlamlocalproperty',
    },
    cookieBannerText:
      'We use cookies to improve your experience, analyse traffic and remember your saved properties. You can accept or manage settings at any time.',
  };
  const existingSettings = await Settings.findOne();
  if (existingSettings) {
    Object.assign(existingSettings, settingsData);
    await existingSettings.save();
  } else {
    await Settings.create(settingsData);
  }
  console.log('Settings: seeded/updated');

  console.log('\nSeed complete. Demo accounts:');
  console.log('  Customer : priya.sharma@mail.co.in   ');
  console.log('  Admin    : admin@irlamproperty.in     ');
  console.log('  Landlord : rahul.mehta@mail.co.in    ');
  console.log('  Landlord : anita.desai@mail.co.in    ');
  console.log('  Tenant   : sneha.iyer@mail.co.in     ');
  console.log('  Tenant   : arjun.nair@mail.co.in     ');

  await mongoose.disconnect();
}

seedAll().catch(async (error) => {
  console.error('Seed failed:', error.message);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});
