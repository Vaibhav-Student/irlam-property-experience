import Navbar from '../../shared/components/Navbar';
import Footer from '../../shared/components/Footer';
import ServiceForm from './ServiceForm';
import { useAuth } from '../../shared/context/useAuth';
import { useEffect } from 'react';
import apartmentIrlamLocks from '../../shared/assets/prop_apt_irlam_locks.jpg';
import heroIrlamHome from '../../shared/assets/hero_irlam_home.jpg';
import './LetYourProperty.css';
import CustomerSidebar from '../../shared/components/CustomerSidebar';

export default function LetYourProperty() {
  const { user } = useAuth();
  useEffect(() => {
    document.title = "Let Your Property — Irlam Local Property Experience";
  }, []);

  return (
    <>

  <div className="customer-root min-h-[1024px] flex" data-stitch-vh="min-h-[1024px]===min-h-screen"><CustomerSidebar /><div className="customer-main flex-1 flex flex-col min-w-0">

    {/* Global Sticky Header & Navigation */}
    <Navbar />

    <main className="flex-1 bg-light-surface-subtle">

      {/* 1. Hero Section */}
      <section className="relative bg-deep-navy overflow-hidden">
        <img src={apartmentIrlamLocks} alt="Modern residential apartments at Sabarmati Riverfront" className="absolute inset-0 w-full h-full object-cover opacity-35" />
        <div className="relative z-10 max-w-7xl mx-auto px-page-x-mobile md:px-page-x py-3xl">
          <div className="max-w-2xl flex flex-col gap-md">
            <span className="inline-flex items-center gap-xs px-md py-1 rounded-full bg-accent-subtle text-on-accent-subtle font-label text-label-sm self-start" data-design-text-token="label-sm">
              ARLA Propertymark Lettings &amp; Management
            </span>
            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-primary text-balance" data-design-text-token="display-lg">
              Let Your Property with Confidence
            </h1>
            <p className="text-body-lg text-primary-tint text-pretty" data-design-text-token="body-lg">
              From single buy-to-let apartments at Sabarmati Riverfront to family homes in Satellite, we protect your investment with thorough tenant vetting, full UK compliance, and proactive management.
            </p>
            <div className="pt-sm flex flex-wrap items-center gap-md">
              <a href="#landlord-enquiry-form" data-component-id="button-accent" data-component-type="button" data-component-variant="secondary" className="inline-flex items-center justify-center gap-sm px-xl py-3 rounded bg-warm-gold text-on-accent font-label text-label-lg hover:bg-accent-subtle transition-colors duration-state-change">
                <span data-design-text-token="label-lg">Request Consultation</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_forward</span>
              </a>
              <a href="tel:+917948904820" className="inline-flex items-center justify-center gap-xs px-lg py-3 rounded border border-primary-tint text-light-on-primary font-label text-label-lg hover:bg-muted-blue transition-colors duration-state-change tabular-nums">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">call</span>
                <span data-design-text-token="label-lg">+91 79 4890 4820</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Benefits of Using the Agency */}
      <section className="bg-light-surface border-b border-outline-variant py-2xl">
        <div className="max-w-7xl mx-auto px-page-x-mobile md:px-page-x flex flex-col gap-xl">
          <div className="max-w-2xl flex flex-col gap-xs">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy" data-design-text-token="headline-lg">
              Why Ahmedabad Landlords Trust Our Team
            </h2>
            <p className="text-body-md text-secondary-text" data-design-text-token="body-md">
              Consistent rental yields, minimal void periods, and complete peace of mind on UK letting regulations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-lg items-stretch">
            <article className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
              <span className="font-headline text-headline-md text-deep-navy tabular-nums" data-design-text-token="headline-md">11 Days</span>
              <h3 className="font-title text-title-lg text-deep-navy" data-design-text-token="title-lg">Average Time to Let</h3>
              <p className="text-body-md text-light-on-surface-subtle" data-design-text-token="body-md">
                Strong local commuter demand near Bodakdev Station lets well-presented homes quickly to pre-registered professionals and families.
              </p>
            </article>

            <article className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
              <span className="font-headline text-headline-md text-deep-navy tabular-nums" data-design-text-token="headline-md">100%</span>
              <h3 className="font-title text-title-lg text-deep-navy" data-design-text-token="title-lg">UK Compliance Managed</h3>
              <p className="text-body-md text-light-on-surface-subtle" data-design-text-token="body-md">
                We track Gas Safety, EICR electrical certificates, EPC ratings, Right to Rent checks, and DPS deposit registration.
              </p>
            </article>

            <article className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
              <span className="font-headline text-headline-md text-deep-navy tabular-nums" data-design-text-token="headline-md">99.2%</span>
              <h3 className="font-title text-title-lg text-deep-navy" data-design-text-token="title-lg">On-Time Rent Collection</h3>
              <p className="text-body-md text-light-on-surface-subtle" data-design-text-token="body-md">
                Comprehensive credit, employment, and previous landlord referencing protects your monthly income from day one.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 3. Tenant Finding Services & Property Management Services */}
      <section className="py-2xl border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-page-x-mobile md:px-page-x flex flex-col gap-xl">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-xs">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy" data-design-text-token="headline-lg">
              Tailored Landlord Service Packages
            </h2>
            <p className="text-body-md text-secondary-text" data-design-text-token="body-md">
              Choose hands-on tenant placement or complete end-to-end property management.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-xl items-stretch">
            {/* Tenant Finding Service */}
            <article className="bg-light-surface border border-outline-variant rounded-md p-xl shadow-sm flex flex-col justify-between gap-lg h-full">
              <div className="flex flex-col gap-md">
                <div className="flex items-center justify-between gap-sm">
                  <h3 className="font-headline text-headline-sm text-deep-navy" data-design-text-token="headline-sm">Tenant Finding Service</h3>
                  <span className="px-sm py-1 rounded-full bg-light-surface-subtle border border-outline-variant font-label text-label-sm text-deep-navy" data-design-text-token="label-sm">Let Only</span>
                </div>
                <p className="text-body-md text-secondary-text" data-design-text-token="body-md">
                  Ideal for experienced landlords who wish to manage day-to-day maintenance themselves once a vetted tenant is moved in.
                </p>
                <ul className="flex flex-col gap-sm text-body-md text-light-on-surface-subtle pt-sm border-t border-outline-variant">
                  <li className="flex items-center gap-xs"><span className="material-symbols-outlined text-status-success" aria-hidden="true">check_circle</span> Accurate Ahmedabad rental valuation &amp; photography</li>
                  <li className="flex items-center gap-xs"><span className="material-symbols-outlined text-status-success" aria-hidden="true">check_circle</span> Rightmove, Zoopla &amp; local database marketing</li>
                  <li className="flex items-center gap-xs"><span className="material-symbols-outlined text-status-success" aria-hidden="true">check_circle</span> Accompanied viewings &amp; tenant referencing</li>
                  <li className="flex items-center gap-xs"><span className="material-symbols-outlined text-status-success" aria-hidden="true">check_circle</span> Assured Shorthold Tenancy (AST) &amp; deposit setup</li>
                </ul>
              </div>
              <a href="#landlord-enquiry-form" data-component-id="button-secondary" data-component-type="button" data-component-variant="secondary" className="w-full inline-flex items-center justify-center px-lg py-3 rounded border border-deep-navy bg-light-surface text-deep-navy font-label text-label-lg hover:bg-primary-tint transition-colors duration-state-change">
                <span data-design-text-token="label-lg">Enquire About Tenant Find</span>
              </a>
            </article>

            {/* Full Property Management */}
            <article className="bg-light-surface border-2 border-deep-navy rounded-md p-xl shadow-md flex flex-col justify-between gap-lg h-full">
              <div className="flex flex-col gap-md">
                <div className="flex items-center justify-between gap-sm">
                  <h3 className="font-headline text-headline-sm text-deep-navy" data-design-text-token="headline-sm">Full Property Management</h3>
                  <span className="px-sm py-1 rounded-full bg-accent-subtle text-on-accent-subtle font-label text-label-sm" data-design-text-token="label-sm">Most Popular</span>
                </div>
                <p className="text-body-md text-secondary-text" data-design-text-token="body-md">
                  Complete peace of mind with rent collection, vetted local tradespeople, routine inspections, and compliance management.
                </p>
                <ul className="flex flex-col gap-sm text-body-md text-light-on-surface-subtle pt-sm border-t border-outline-variant">
                  <li className="flex items-center gap-xs"><span className="material-symbols-outlined text-status-success" aria-hidden="true">check_circle</span> Everything in Tenant Finding Service included</li>
                  <li className="flex items-center gap-xs"><span className="material-symbols-outlined text-status-success" aria-hidden="true">check_circle</span> Monthly rent collection &amp; landlord statements</li>
                  <li className="flex items-center gap-xs"><span className="material-symbols-outlined text-status-success" aria-hidden="true">check_circle</span> 24/7 maintenance coordination with local contractors</li>
                  <li className="flex items-center gap-xs"><span className="material-symbols-outlined text-status-success" aria-hidden="true">check_circle</span> Mid-term property inspections &amp; renewal reviews</li>
                </ul>
              </div>
              <a href="#landlord-enquiry-form" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="w-full inline-flex items-center justify-center px-lg py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-muted-blue transition-colors duration-state-change">
                <span data-design-text-token="label-lg">Choose Full Management</span>
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* 4. Rental Marketing & Landlord Support */}
      <section className="bg-light-surface border-b border-outline-variant py-2xl">
        <div className="max-w-7xl mx-auto px-page-x-mobile md:px-page-x grid grid-cols-1 lg:grid-cols-12 gap-2xl items-center">
          <div className="lg:col-span-6 flex flex-col gap-md">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy" data-design-text-token="headline-lg">
              Rental Marketing &amp; Dedicated Landlord Support
            </h2>
            <p className="text-body-md text-secondary-text" data-design-text-token="body-md">
              We showcase your rental property with crisp interior photography, clear floor plans, and instant alerts to qualified tenants relocating to Bodakdev, Satellite, and Ahmedabad Park.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-md pt-sm">
              <div className="bg-light-surface-subtle border border-outline-variant rounded-md p-md flex flex-col gap-xs">
                <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Portal &amp; Commuter Reach</span>
                <span className="text-body-sm text-secondary-text" data-design-text-token="body-sm">Featured listings across major UK portals and direct commuter alerts.</span>
              </div>
              <div className="bg-light-surface-subtle border border-outline-variant rounded-md p-md flex flex-col gap-xs">
                <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Direct Property Manager</span>
                <span className="text-body-sm text-secondary-text" data-design-text-token="body-sm">One dedicated C.G. Road contact for inspections, repairs, and renewals.</span>
              </div>
            </div>
          </div>
          <div className="lg:col-span-6 rounded-md overflow-hidden border border-outline-variant shadow-sm">
            <img src={heroIrlamHome} alt="Modern kitchen in an Bodakdev rental property" className="w-full h-80 object-cover" />
          </div>
        </div>
      </section>

      {/* 5. Letting Process */}
      <section className="py-2xl border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-page-x-mobile md:px-page-x flex flex-col gap-xl">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-xs">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy" data-design-text-token="headline-lg">
              Our Letting Process
            </h2>
            <p className="text-body-md text-secondary-text" data-design-text-token="body-md">
              Four straightforward steps to securing reliable tenants for your property.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg items-stretch">
            <div className="bg-light-surface border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
              <span className="w-10 h-10 rounded-full bg-primary-tint text-deep-navy flex items-center justify-center">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">request_quote</span>
              </span>
              <h3 className="font-title text-title-md text-deep-navy" data-design-text-token="title-md">Rental Appraisal</h3>
              <p className="text-body-sm text-secondary-text" data-design-text-token="body-sm">Benchmark expected monthly rent and review compliance certificates.</p>
            </div>
            <div className="bg-light-surface border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
              <span className="w-10 h-10 rounded-full bg-primary-tint text-deep-navy flex items-center justify-center">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">campaign</span>
              </span>
              <h3 className="font-title text-title-md text-deep-navy" data-design-text-token="title-md">Launch &amp; Viewings</h3>
              <p className="text-body-sm text-secondary-text" data-design-text-token="body-sm">Professional listing launch with accompanied viewings by our team.</p>
            </div>
            <div className="bg-light-surface border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
              <span className="w-10 h-10 rounded-full bg-primary-tint text-deep-navy flex items-center justify-center">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">fact_check</span>
              </span>
              <h3 className="font-title text-title-md text-deep-navy" data-design-text-token="title-md">Tenant Referencing</h3>
              <p className="text-body-sm text-secondary-text" data-design-text-token="body-sm">Credit, affordability, Right to Rent, and landlord reference checks.</p>
            </div>
            <div className="bg-light-surface border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
              <span className="w-10 h-10 rounded-full bg-primary-tint text-deep-navy flex items-center justify-center">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">vpn_key</span>
              </span>
              <h3 className="font-title text-title-md text-deep-navy" data-design-text-token="title-md">Check-In &amp; Management</h3>
              <p className="text-body-sm text-secondary-text" data-design-text-token="body-sm">Photographic inventory, key handover, and ongoing management.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Frequently Asked Questions */}
      <section className="bg-light-surface border-b border-outline-variant py-2xl">
        <div className="max-w-4xl mx-auto px-page-x-mobile md:px-page-x flex flex-col gap-xl">
          <div className="text-center flex flex-col gap-xs">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy" data-design-text-token="headline-lg">
              Landlord FAQs
            </h2>
          </div>

          <div className="flex flex-col gap-sm">
            <details open className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg">
              <summary className="font-label text-label-lg text-deep-navy cursor-pointer">What safety certificates are required before letting a property?</summary>
              <p className="text-body-md text-secondary-text pt-sm" data-design-text-token="body-md">
                Landlords must have a valid Gas Safety Certificate (annual), an Electrical Installation Condition Report (EICR every 5 years), an EPC rated E or above, and working smoke/CO alarms.
              </p>
            </details>
            <details className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg">
              <summary className="font-label text-label-lg text-deep-navy cursor-pointer">How are tenant deposits protected?</summary>
              <p className="text-body-md text-secondary-text pt-sm" data-design-text-token="body-md">
                All deposits are registered with an approved UK government scheme (DPS) within 30 days of receipt, with prescribed information issued to the tenant.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* 7. Landlord Enquiry Form */}
      <section id="landlord-enquiry-form" className="py-2xl">
        <div className="max-w-4xl mx-auto px-page-x-mobile md:px-page-x flex flex-col gap-xl">
          <div className="text-center flex flex-col gap-xs">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy" data-design-text-token="headline-lg">
              Request a Landlord Consultation
            </h2>
            <p className="text-body-md text-secondary-text" data-design-text-token="body-md">
              Share your property details below for a tailored rental valuation and management proposal.
            </p>
          </div>

          <ServiceForm kind="Let" id="let-form" className="bg-light-surface border border-outline-variant rounded-md p-xl md:p-2xl shadow-sm flex flex-col gap-lg">
            

            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Full Name *</span>
                <input name="name" defaultValue={user?.name || ''} id="let-name" type="text" required placeholder="e.g. Rohan Sharma" className="w-full rounded border border-outline bg-light-surface px-md py-2.5 text-body-md text-light-on-surface focus:border-deep-navy focus:ring-2 focus:ring-warm-gold focus:outline-none" />
              </label>

              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Email Address *</span>
                <input name="email" defaultValue={user?.email || ''} id="let-email" type="email" required placeholder="e.g. rohan.sharma@mail.co.in" className="w-full rounded border border-outline bg-light-surface px-md py-2.5 text-body-md text-light-on-surface focus:border-deep-navy focus:ring-2 focus:ring-warm-gold focus:outline-none" />
              </label>

              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Phone Number *</span>
                <input name="phone" defaultValue={user?.phone || ''} id="let-phone" type="tel" required placeholder="e.g. +91 98765 43236" className="w-full rounded border border-outline bg-light-surface px-md py-2.5 text-body-md text-light-on-surface focus:border-deep-navy focus:ring-2 focus:ring-warm-gold focus:outline-none" />
              </label>

              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Property Address *</span>
                <input name="address" id="let-address" type="text" required placeholder="e.g. 96 Maninagar Road, Bodakdev, 380015" className="w-full rounded border border-outline bg-light-surface px-md py-2.5 text-body-md text-light-on-surface focus:border-deep-navy focus:ring-2 focus:ring-warm-gold focus:outline-none" />
              </label>

              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Property Type</span>
                <select name="propertyType" className="w-full rounded border border-outline bg-light-surface px-md py-2.5 text-body-md text-light-on-surface focus:border-deep-navy focus:ring-2 focus:ring-warm-gold focus:outline-none">
                  <option>Semi-Detached</option>
                  <option>Detached</option>
                  <option>Terraced</option>
                  <option>Flat / Apartment</option>
                  <option>Bungalow</option>
                  <option>Commercial Unit</option>
                </select>
              </label>

              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Number of Bedrooms</span>
                <select name="bedrooms" defaultValue="3 Bedrooms" className="w-full rounded border border-outline bg-light-surface px-md py-2.5 text-body-md text-light-on-surface focus:border-deep-navy focus:ring-2 focus:ring-warm-gold focus:outline-none">
                  <option>1 Bedroom</option>
                  <option>2 Bedrooms</option>
                  <option>3 Bedrooms</option>
                  <option>4 Bedrooms</option>
                  <option>5+ Bedrooms</option>
                </select>
              </label>

              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Expected Monthly Rent</span>
                <input name="Expected rent" id="let-rent" type="text" placeholder="e.g. ₹1.25 Lakh/month" className="w-full rounded border border-outline bg-light-surface px-md py-2.5 text-body-md text-light-on-surface focus:border-deep-navy focus:ring-2 focus:ring-warm-gold focus:outline-none" />
              </label>

              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Required Service</span>
                <select name="Service" defaultValue="Full Property Management" className="w-full rounded border border-outline bg-light-surface px-md py-2.5 text-body-md text-light-on-surface focus:border-deep-navy focus:ring-2 focus:ring-warm-gold focus:outline-none">
                  <option>Full Property Management</option>
                  <option>Tenant Find Only</option>
                  <option>Rent Collection Service</option>
                  <option>Commercial Letting</option>
                </select>
              </label>

              <label className="flex flex-col gap-xs md:col-span-2">
                <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Additional Message</span>
                <textarea name="message" rows="3" placeholder="Tell us when your property is available, whether it is furnished, or if you have existing tenants..." className="w-full rounded border border-outline bg-light-surface px-md py-2.5 text-body-md text-light-on-surface focus:border-deep-navy focus:ring-2 focus:ring-warm-gold focus:outline-none"></textarea>
              </label>
            </div>

            <div className="flex justify-end pt-sm border-t border-outline-variant">
              <button type="submit" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="px-xl py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-muted-blue transition-colors duration-state-change">
                <span data-design-text-token="label-lg">Request Consultation</span>
              </button>
            </div>
          </ServiceForm>

          
        </div>
      </section>

    </main>

    {/* Existing Website Footer */}
    <Footer />

  </div></div>

  



    </>
  );
}






