import { typesFor } from '../../shared/utils/propertySearch';
import CustomerSidebar from '../../shared/components/CustomerSidebar';
import { useNavigate } from 'react-router-dom';
import useResource from '../../shared/services/useResource';
import api, { apiErrorMessage } from '../../shared/services/api';
import { propertyImage, formatPrice } from '../../shared/utils/propertyImages';
import { useAuth } from '../../shared/context/useAuth';
import { useState } from 'react';
import Navbar from '../../shared/components/Navbar';
import Footer from '../../shared/components/Footer';
import './HomePage.css';
import {
  HERO_IMAGE,
  HOW_IT_WORKS_STEPS,
  PROPERTY_CATEGORIES,
  WHY_CHOOSE_ITEMS,
} from './homeData';

const SEARCH_MODES = ['Buy', 'Rent', 'Commercial'];
const MONTHLY_RENTS = [10000, 20000, 30000, 50000, 75000, 85000, 100000, 125000, 150000, 175000, 200000, 250000, 300000];
const SALE_MIN = [15000000, 25000000, 35000000, 45000000];
const SALE_MAX = [25000000, 35000000, 50000000, 75000000];

function priceOptions(values, renting) {
  return values.map(value => (
    <option key={value} value={value}>
      &#8377;{renting ? value.toLocaleString('en-IN') : (value / 10000000) + ' Cr'}
    </option>
  ));
}

/**
 * Customer Website — Home (Landing/Home page) from Stitch project "Bodakdev Property Platform UI/UX".
 */
function SectionStatus({ request, label }) {
  if (request.error) return <p role="alert" className="col-span-full">
    Unable to load {label}. <button className="underline" onClick={request.reload}>Retry</button>
  </p>;
  if (!request.data) return <p role="status">Loading {label}...</p>;
  if (!request.data.length) return <p>No {label} available.</p>;
  return null;
}

function HomePage() {
  const [searchMode, setSearchMode] = useState('Buy');
  const [location, setLocation] = useState('');
  const [propertyType, setPropertyType] = useState('all');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [bedrooms, setBedrooms] = useState('');
  const { data: counts, error: countError, reload: retryCounts } = useResource('/properties/counts');
  const types = ['residential-sale','residential-rent','commercial-sale','commercial-rent'];
  const { data: settings } = useResource('/content/settings');
  const featuredRequest = useResource('/properties?featured=true&limit=6');
  const featured = featuredRequest.data;
  const articlesRequest = useResource('/content/blog');
  const articles = articlesRequest.data;
  const reviewsRequest = useResource('/content/testimonial');
  const reviews = reviewsRequest.data;
  const guidesRequest = useResource('/content/area-guide');
  const guides = guidesRequest.data;
  const navigate = useNavigate();
  const { user, setUser } = useAuth();
  const [searchFeedback, setSearchFeedback] = useState('');
  const savedIds = user?.savedProperties || [];
  const renting = searchMode === 'Rent';
  const invalidRange = Boolean(minPrice && maxPrice && Number(minPrice) > Number(maxPrice));

  function handleModeChange(mode) {
    if (mode === searchMode) return;
    setSearchMode(mode);
    setMinPrice('');
    setMaxPrice('');
    if (mode === 'Commercial' || searchMode === 'Commercial' || propertyType === 'commercial') {
      setPropertyType('all');
      setBedrooms('');
    }
  }
  function handleSearchSubmit(event) {
    event.preventDefault();
    if (invalidRange) return;
    const query = new URLSearchParams({ mode: searchMode, keyword: location.trim(), propertyType, minPrice, maxPrice, beds: bedrooms });
    navigate('/listings?' + query);
  }
  async function toggleFavourite(id) {
    if (!user) return navigate('/login');
    try {
      const { data } = await api[savedIds.includes(id) ? 'delete' : 'put']('/users/saved/' + id);
      setUser(current => {
        if (!current) return current;
        const ids = (current.savedProperties || []).filter(v => v !== id);
        return {...current,savedProperties:data.saved ? [...ids,id] : ids};
      });
      setSearchFeedback(data.message);
    } catch (err) { setSearchFeedback(apiErrorMessage(err,'Unable to save listing.')); }
  }
  const FEATURED_PROPERTIES = (featured || []).map(row => ({
    ...row, id: row._id, image: propertyImage(row), imageAlt: row.title, price: formatPrice(row),
    category: row.category || row.propertyType, address: Object.values(row.address || {}).join(', '),
    statusClass: 'bg-white text-deep-navy', categoryClass: 'bg-primary-tint text-deep-navy',
    specs: [{ icon: 'bed', label: row.bedrooms + ' bedrooms' }, { icon: 'bathtub', label: row.bathrooms + ' baths' }],
    footerMeta: row.listingType,
  }));
  const AREA_GUIDES = (guides || []).map(row => ({ name: row.title, image: propertyImage({ images: [row.coverImage] }),
    imageAlt: row.title, description: row.summary, slug: row.slug, cta: 'View guide' }));
  const TESTIMONIALS = (reviews || []).slice(0,3).map(row => ({ author: row.title, role: row.authorOrRole,
    quote: row.body || row.summary, badge: row.rating ? row.rating + ' / 5' : '' }));
  const LATEST_ARTICLES = (articles || []).slice(0,3).map(row => ({ ...row, meta: row.category }));

  const showSidebar = user && user.role !== 'admin';
  return (
    <div className={showSidebar ? 'customer-root flex' : undefined}>
      {showSidebar && <CustomerSidebar />}
      <div className={showSidebar ? 'customer-main flex-1 flex flex-col' : 'min-h-screen flex flex-col'}>
      <Navbar savedCount={savedIds.length} />

      <main id="top" className="flex-1">
        {/* Hero Section & Property Search Interface */}
        <section className="relative bg-deep-navy text-light-on-primary">
          <div className="absolute inset-0 overflow-hidden">
            <img
              src={HERO_IMAGE.src}
              alt={HERO_IMAGE.alt}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-deep-navy/75" />
          </div>

          <div className="relative max-w-7xl mx-auto px-page-x-mobile md:px-page-x py-2xl lg:py-3xl flex flex-col gap-xl">
            <div className="max-w-2xl flex flex-col gap-md">
              <span className="inline-flex items-center gap-xs w-fit px-md py-xs rounded-full bg-warm-gold text-on-accent font-label text-label-sm">
                Bodakdev &amp; Satellite Specialists • Ahmedabad
              </span>
              <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-primary text-balance">
                {settings?.homeTitle || 'Find Your Perfect Property in Bodakdev'}
              </h1>
              <p className="text-body-lg text-primary-tint text-pretty max-w-prose">
                {settings?.homeIntro || 'Established local estate agents helping buyers, sellers, landlords, and tenants across Bodakdev, Satellite, and surrounding Ahmedabad, Gujarat communities.'}
              </p>
            </div>

            {/* Interactive Property Search Interface */}
            <div className="w-full">
              <div
                role="tablist"
                aria-label="Property search mode"
                className="inline-flex rounded-t-md bg-light-surface-subtle p-xs gap-xs"
              >
                {SEARCH_MODES.map((mode) => {
                  const isActive = searchMode === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      role="tab"
                      id={`tab-${mode.toLowerCase()}`}
                      aria-selected={isActive}
                      aria-controls="search-panel"
                      tabIndex={isActive ? 0 : -1}
                      onClick={() => handleModeChange(mode)}
                      className={`search-tab px-lg py-2.5 rounded-sm font-label text-label-lg transition-colors duration-state-change ${
                        isActive
                          ? 'bg-light-primary text-light-on-primary'
                          : 'text-light-on-surface-subtle hover:bg-light-surface hover:text-deep-navy'
                      }`}
                    >
                      <span>{mode}</span>
                    </button>
                  );
                })}
              </div>

              <form
                id="search-panel"
                role="tabpanel"
                aria-labelledby={`tab-${searchMode.toLowerCase()}`}
                onSubmit={handleSearchSubmit}
                className="bg-light-surface text-light-on-surface rounded-b-md rounded-tr-md p-lg shadow-md border border-outline-variant"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-md items-end">
                  {/* Location Input */}
                  <label className="lg:col-span-2 flex flex-col gap-xs">
                    <span className="font-label text-label-md text-deep-navy">Location</span>
                    <div className="relative flex items-center">
                      <span
                        className="material-symbols-outlined absolute left-3 text-secondary-text text-title-md pointer-events-none"
                        aria-hidden="true"
                      >
                        location_on
                      </span>
                      <input
                        id="search-location"
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="Bodakdev, Satellite, or Ahmedabad"
                        className="w-full rounded border border-outline bg-light-surface pl-10 pr-md py-2.5 text-body-md text-light-on-surface placeholder:text-secondary-text focus:border-deep-navy focus:ring-2 focus:ring-warm-gold focus:outline-none"
                      />
                    </div>
                  </label>

                  {/* Property Type Dropdown */}
                  <label className="flex flex-col gap-xs">
                    <span className="font-label text-label-md text-deep-navy">Property Type</span>
                    <select
                      id="search-type"
                      value={propertyType}
                      onChange={(e) => setPropertyType(e.target.value)}
                      className="w-full rounded border border-outline bg-light-surface px-md py-2.5 text-body-md text-light-on-surface focus:border-deep-navy focus:ring-2 focus:ring-warm-gold focus:outline-none"
                    >
                      <option value="all">All Types</option>
                      {typesFor(searchMode).map(type => (
                        <option key={type} value={type.toLowerCase()}>{type === 'Apartment' ? 'Flat / Apartment' : type}</option>
                      ))}
                    </select>
                  </label>

                  {/* Min Price */}
                  <label className="flex flex-col gap-xs">
                    <span className="font-label text-label-md text-deep-navy">{renting ? 'Min rent / month' : 'Min Price'}</span>
                    <select
                      id="search-min-price"
                      value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value)}
                      className="w-full rounded border border-outline bg-light-surface px-md py-2.5 text-body-md text-light-on-surface focus:border-deep-navy focus:ring-2 focus:ring-warm-gold focus:outline-none"
                    >
                      <option value="">No min</option>
                      {priceOptions(renting ? MONTHLY_RENTS : SALE_MIN, renting)}
                    </select>
                  </label>

                  {/* Max Price */}
                  <label className="flex flex-col gap-xs">
                    <span className="font-label text-label-md text-deep-navy">{renting ? 'Max rent / month' : 'Max Price'}</span>
                    <select
                      id="search-max-price"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      className="w-full rounded border border-outline bg-light-surface px-md py-2.5 text-body-md text-light-on-surface focus:border-deep-navy focus:ring-2 focus:ring-warm-gold focus:outline-none"
                    >
                      <option value="">No max</option>
                      {priceOptions(renting ? MONTHLY_RENTS : SALE_MAX, renting)}
                    </select>
                  </label>

                  {/* Bedrooms */}
                  <div className="flex flex-col sm:flex-row lg:flex-col gap-sm">
                    <label className="flex flex-col gap-xs w-full">
                      <span className="font-label text-label-md text-deep-navy">Bedrooms</span>
                      <select
                        id="search-beds"
                        disabled={searchMode === 'Commercial'}
                        value={bedrooms}
                        onChange={(e) => setBedrooms(e.target.value)}
                        className="w-full rounded border border-outline bg-light-surface px-md py-2.5 text-body-md text-light-on-surface focus:border-deep-navy focus:ring-2 focus:ring-warm-gold focus:outline-none"
                      >
                        <option value="">Any</option>
                        <option value="1">1+ Bed</option>
                        <option value="2">2+ Beds</option>
                        <option value="3">3+ Beds</option>
                        <option value="4">4+ Beds</option>
                      </select>
                    </label>
                  </div>
                </div>

                <div className="mt-md pt-md border-t border-outline-variant flex flex-wrap items-center justify-between gap-md">
                  <p id="search-feedback" aria-live="polite" className="text-body-sm text-secondary-text">
                    {invalidRange ? 'Minimum price must be less than or equal to maximum price.' : searchFeedback}
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-sm px-xl py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-muted-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-gold transition-colors duration-state-change"
                  >
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      search
                    </span>
                    <span>{settings?.homeAction || 'Search Properties'}</span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>

        {/* Featured Properties */}
        <section id="featured" className="bg-light-surface-subtle py-2xl lg:py-3xl">
          <div className="max-w-7xl mx-auto px-page-x-mobile md:px-page-x flex flex-col gap-xl">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-md">
              <div className="flex flex-col gap-xs">
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy text-balance">
                  Featured Properties
                </h2>
                <p className="text-body-lg text-secondary-text max-w-prose">
                  Handpicked residential homes and canal-side apartments currently available in
                  Bodakdev and Satellite.
                </p>
              </div>
              <a
                href="/listings"
                className="inline-flex items-center gap-xs font-label text-label-lg text-deep-navy hover:text-muted-blue transition-colors duration-state-change"
              >
                <span>Browse All Listings</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg items-stretch">
              <SectionStatus request={featuredRequest} label="featured properties" />
              {FEATURED_PROPERTIES.map((property) => {
                const isSaved = savedIds.includes(property.id);
                return (
                  <article
                    key={property.id}
                    className="bg-light-surface border border-outline-variant rounded-md overflow-hidden shadow-sm flex flex-col justify-between h-full"
                  >
                    <div>
                      <div className="relative aspect-[4/3] overflow-hidden bg-light-surface-subtle">
                        <img
                          src={property.image}
                          alt={property.imageAlt}
                          className="w-full h-full object-cover"
                        />
                        <span
                          className={`absolute top-3 left-3 px-sm py-xs rounded-full font-label text-label-sm ${property.statusClass}`}
                        >
                          {property.status}
                        </span>
                        <button
                          type="button"
                          aria-label={`Save ${property.title} to favourites`}
                          aria-pressed={isSaved}
                          onClick={() => toggleFavourite(property.id)}
                          className={`fav-btn absolute top-3 right-3 w-10 h-10 rounded-full bg-light-surface border border-outline-variant flex items-center justify-center hover:text-warm-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-gold transition-colors duration-state-change ${
                            isSaved ? 'text-warm-gold' : 'text-deep-navy'
                          }`}
                        >
                          <span
                            className={`material-symbols-outlined text-title-lg ${
                              isSaved ? 'home-fav-icon--filled' : 'home-fav-icon--outline'
                            }`}
                            aria-hidden="true"
                          >
                            {isSaved ? 'favorite' : 'favorite_border'}
                          </span>
                        </button>
                      </div>

                      <div className="p-lg flex flex-col gap-sm">
                        <div className="flex items-baseline justify-between gap-sm">
                          <span className="font-headline text-headline-sm text-deep-navy tabular-nums">
                            {property.price}
                          </span>
                          <span
                            className={`px-sm py-xs rounded-full font-label text-label-sm ${property.categoryClass}`}
                          >
                            {property.category}
                          </span>
                        </div>
                        <h3 className="font-title text-title-lg text-light-on-surface">
                          {property.title}
                        </h3>
                        <p className="flex items-center gap-xs text-body-sm text-secondary-text">
                          <span
                            className="material-symbols-outlined text-body-lg text-warm-gold"
                            aria-hidden="true"
                          >
                            location_on
                          </span>
                          <span>{property.address}</span>
                        </p>
                        <div className="flex items-center gap-lg pt-sm text-body-sm text-light-on-surface-subtle">
                          {property.specs.map((spec) => (
                            <span key={spec.label} className="inline-flex items-center gap-xs">
                              <span
                                className="material-symbols-outlined text-body-lg"
                                aria-hidden="true"
                              >
                                {spec.icon}
                              </span>{' '}
                              {spec.label}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <footer className="px-lg py-md border-t border-outline-variant flex items-center justify-between gap-sm bg-light-surface">
                      <span className="text-body-sm text-secondary-text">{property.footerMeta}</span>
                      <button onClick={() => navigate("/property/" + property.id)}
                        type="button"
                        className="px-md py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-muted-blue transition-colors duration-state-change"
                      >
                        <span>View Details</span>
                      </button>
                    </footer>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Property Categories */}
        <section id="categories" className="bg-light-surface py-2xl lg:py-3xl">
          <div className="max-w-7xl mx-auto px-page-x-mobile md:px-page-x flex flex-col gap-xl">
            <div className="flex flex-col gap-xs max-w-2xl">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy text-balance">
                Explore by Property Category
              </h2>
              <p className="text-body-lg text-secondary-text">
                Dedicated residential and commercial divisions tailored to the Ahmedabad and Gujarat
                market.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg items-stretch">
              {countError && <p role="alert" className="col-span-full">Listing totals are unavailable. <button className="underline" onClick={retryCounts}>Retry</button></p>}
              {PROPERTY_CATEGORIES.map((category,index) => (
                <a
                  key={category.title}
                  href={'/listings?listingType=' + types[index]}
                  className="group bg-light-surface border border-outline-variant rounded-md p-lg flex flex-col justify-between gap-md hover:border-warm-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-gold transition-colors duration-state-change h-full"
                >
                  <div className="flex flex-col gap-sm">
                    <span
                      className={`w-12 h-12 rounded flex items-center justify-center ${category.iconBoxClass}`}
                    >
                      <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                        {category.icon}
                      </span>
                    </span>
                    <h3 className="font-headline text-headline-sm text-deep-navy group-hover:text-muted-blue transition-colors duration-state-change">
                      {category.title}
                    </h3>
                    <p className="text-body-md text-secondary-text">{category.description}</p>
                  </div>
                  <span className="inline-flex items-center gap-xs font-label text-label-md text-deep-navy tabular-nums">
                    {counts ? (counts[types[index]] ?? 0) + ' listings' : 'Browse listings'}{' '}
                    <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                      arrow_forward
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section id="why-choose-us" className="bg-light-surface-subtle py-2xl lg:py-3xl">
          <div className="max-w-7xl mx-auto px-page-x-mobile md:px-page-x grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">
            <div className="lg:col-span-5 flex flex-col gap-md">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy text-balance">
                Why Choose Irlam Local Property Experience
              </h2>
              <p className="text-body-lg text-secondary-text text-pretty">
                We combine deep street-level knowledge of Bodakdev and Satellite with transparent
                communication, accurate valuations, and dedicated end-to-end support.
              </p>
              <div className="grid grid-cols-2 gap-md pt-md border-t border-outline-variant">
                <div>
                  <p className="font-headline text-headline-md text-deep-navy tabular-nums">
                    18+ Years
                  </p>
                  <p className="text-body-sm text-secondary-text">Serving Ahmedabad homeowners</p>
                </div>
                <div>
                  <p className="font-headline text-headline-md text-deep-navy tabular-nums">98%</p>
                  <p className="text-body-sm text-secondary-text">Asking price achieved</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-lg">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <article
                  key={item.title}
                  className="bg-light-surface border border-outline-variant rounded-md p-lg flex flex-col gap-sm"
                >
                  <span
                    className="material-symbols-outlined text-headline-md text-warm-gold"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <h3 className="font-title text-title-lg text-deep-navy">{item.title}</h3>
                  <p className="text-body-md text-secondary-text">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="bg-light-surface py-2xl lg:py-3xl">
          <div className="max-w-7xl mx-auto px-page-x-mobile md:px-page-x flex flex-col gap-xl">
            <div className="flex flex-col gap-xs max-w-2xl">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy text-balance">
                How It Works
              </h2>
              <p className="text-body-lg text-secondary-text">
                Four straightforward steps from first search to collecting your keys.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg">
              {HOW_IT_WORKS_STEPS.map((step) => (
                <div key={step.title} className="border-t-2 border-warm-gold pt-md flex flex-col gap-sm">
                  <span
                    className="material-symbols-outlined text-headline-md text-deep-navy"
                    aria-hidden="true"
                  >
                    {step.icon}
                  </span>
                  <h3 className="font-title text-title-lg text-deep-navy">{step.title}</h3>
                  <p className="text-body-md text-secondary-text">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Local Area Guides */}
        <section id="area-guides" className="bg-light-surface-subtle py-2xl lg:py-3xl">
          <div className="max-w-7xl mx-auto px-page-x-mobile md:px-page-x flex flex-col gap-xl">
            <div className="flex flex-col gap-xs max-w-2xl">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy text-balance">
                Local Area Guides
              </h2>
              <p className="text-body-lg text-secondary-text">
                Explore schools, rail connections, green spaces, and neighbourhood character before
                you move.
              </p>
                <a className="font-semibold underline" href="/local-area-information">Local Area Information</a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-lg items-stretch">
              <SectionStatus request={guidesRequest} label="area guides" />
                {AREA_GUIDES.map((guide) => (
                <article
                  key={guide.name}
                  className="bg-light-surface border border-outline-variant rounded-md overflow-hidden shadow-sm flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="aspect-video overflow-hidden">
                      <img
                        src={guide.image}
                        alt={guide.imageAlt}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-lg flex flex-col gap-sm">
                      <h3 className="font-headline text-headline-sm text-deep-navy">{guide.name}</h3>
                      <p className="text-body-md text-secondary-text">{guide.description}</p>
                    </div>
                  </div>
                  <div className="px-lg pb-lg">
                    <a
                      href={"/area-guides?slug=" + encodeURIComponent(guide.slug)}
                      className="inline-flex items-center gap-xs font-label text-label-md text-deep-navy hover:text-muted-blue"
                    >
                      <span>{guide.cta}</span>
                      <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
                        arrow_forward
                      </span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Customer Testimonials & Latest Blogs */}
        <section className="bg-light-surface py-2xl lg:py-3xl">
          <div className="max-w-7xl mx-auto px-page-x-mobile md:px-page-x flex flex-col gap-2xl">
            {/* Testimonials */}
            <div className="flex flex-col gap-xl">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy">
                What Local Clients Say
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
                <SectionStatus request={reviewsRequest} label="testimonials" />
                {TESTIMONIALS.map((testimonial) => (
                  <blockquote
                    key={testimonial.author}
                    className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg flex flex-col justify-between gap-md"
                  >
                    <p className="text-body-lg text-light-on-surface text-pretty">
                      {testimonial.quote}
                    </p>
                    <footer className="flex items-center justify-between pt-sm border-t border-outline-variant">
                      <div>
                        <p className="font-label text-label-md text-deep-navy">
                          {testimonial.author}
                        </p>
                        <p className="text-body-sm text-secondary-text">{testimonial.role}</p>
                      </div>
                      <span className="px-sm py-xs rounded-full bg-success-tint text-on-success-tint font-label text-label-sm">
                        {testimonial.badge}
                      </span>
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>

            {/* Latest Blogs & Articles */}
            <div className="flex flex-col gap-xl pt-xl border-t border-outline-variant">
              <div className="flex items-end justify-between gap-md">
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy">
                  Latest Local Articles
                </h2>
                <a
                  href="/blog-articles"
                  className="font-label text-label-lg text-deep-navy hover:text-muted-blue"
                >
                  All Articles
                </a>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
                <SectionStatus request={articlesRequest} label="articles" />
                {LATEST_ARTICLES.map((article) => (
                  <article
                    key={article.title}
                    className="border border-outline-variant rounded-md p-lg flex flex-col justify-between gap-md bg-light-surface"
                  >
                    <div className="flex flex-col gap-xs">
                      <span className="font-label text-label-sm text-muted-blue uppercase">
                        {article.meta}
                      </span>
                      <h3 className="font-headline text-headline-sm text-deep-navy">
                        {article.title}
                      </h3>
                      <p className="text-body-md text-secondary-text">{article.summary}</p>
                    </div>
                    <a
                      href={"/blog-article-details?slug=" + encodeURIComponent(article.slug)}
                      className="font-label text-label-md text-deep-navy hover:text-muted-blue"
                    >
                      Read Article →
                    </a>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Call-to-Action Section */}
        <section id="valuation-cta" className="bg-light-primary text-light-on-primary py-2xl">
          <div className="max-w-7xl mx-auto px-page-x-mobile md:px-page-x flex flex-col lg:flex-row items-start lg:items-center justify-between gap-lg">
            <div className="flex flex-col gap-sm max-w-2xl">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-primary text-balance">
                Thinking of Selling or Letting in Bodakdev?
              </h2>
              <p className="text-body-lg text-primary-tint">
                Book a free, no-obligation property valuation with our local branch specialists.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-md">
              <button onClick={() => navigate("/property-valuation-request")}
                type="button"
                className="px-xl py-3 rounded bg-warm-gold text-on-accent font-label text-label-lg hover:bg-accent-subtle transition-colors duration-state-change"
              >
                <span>Request Free Valuation</span>
              </button>
              <button onClick={() => navigate("/contact-us")}
                type="button"
                className="px-xl py-3 rounded border border-primary-tint text-light-on-primary font-label text-label-lg hover:bg-muted-blue transition-colors duration-state-change"
              >
                <span>Contact Branch</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      </div>
    </div>
  );
}

export default HomePage;






