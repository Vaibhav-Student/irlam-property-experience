import { branchToday } from '../../shared/utils/bookingTime';
import Navbar from '../../shared/components/Navbar';
import Footer from '../../shared/components/Footer';
import ServiceForm from './ServiceForm';
import { useAuth } from '../../shared/context/useAuth';
import { useEffect } from 'react';
import heroIrlamHome from '../../shared/assets/hero_irlam_home.jpg';
import './PropertyValuationRequest.css';
import CustomerSidebar from '../../shared/components/CustomerSidebar';

export default function PropertyValuationRequest() {
  const { user } = useAuth();
  useEffect(() => {
    document.title = "Property Valuation Request — Irlam Local Property Experience";
  }, []);

  return (
    <>

  <div className="customer-root min-h-[1024px] flex" data-stitch-vh="min-h-[1024px]===min-h-screen"><CustomerSidebar /><div className="customer-main flex-1 flex flex-col min-w-0">

    {/* Global Sticky Header & Navigation */}
    <Navbar />

    <main className="flex-1 bg-light-surface-subtle">

      {/* Hero Section with Property Photography */}
      <section className="relative bg-deep-navy overflow-hidden">
        <img src={heroIrlamHome} alt="Residential home in Bodakdev, Ahmedabad, Gujarat" className="absolute inset-0 w-full h-full object-cover opacity-35" />
        <div className="relative z-10 max-w-7xl mx-auto px-page-x-mobile md:px-page-x py-3xl">
          <div className="max-w-2xl flex flex-col gap-md">
            <span className="inline-flex items-center gap-xs px-md py-1 rounded-full bg-accent-subtle text-on-accent-subtle font-label text-label-sm self-start" data-design-text-token="label-sm">
              Free Ahmedabad Market Appraisal
            </span>
            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-primary text-balance" data-design-text-token="display-lg">
              Discover What Your Property Is Worth
            </h1>
            <p className="text-body-lg text-primary-tint text-pretty" data-design-text-token="body-lg">
              Accurate, evidence-backed sales and rental valuations across Bodakdev, Satellite, and Ahmedabad, Gujarat from local specialists who know every street.
            </p>
            <div className="pt-sm flex flex-wrap items-center gap-md">
              <a href="#valuation-form-section" data-component-id="button-accent" data-component-type="button" data-component-variant="secondary" className="inline-flex items-center justify-center gap-sm px-xl py-3 rounded bg-warm-gold text-on-accent font-label text-label-lg hover:bg-accent-subtle transition-colors duration-state-change">
                <span data-design-text-token="label-lg">Book Free Valuation</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">arrow_downward</span>
              </a>
              <span className="text-body-sm text-primary-tint" data-design-text-token="body-sm">No obligation • 24-hour response</span>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Our Valuation Service */}
      <section className="bg-light-surface border-b border-outline-variant py-2xl">
        <div className="max-w-7xl mx-auto px-page-x-mobile md:px-page-x flex flex-col gap-xl">
          <div className="max-w-2xl flex flex-col gap-xs">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy" data-design-text-token="headline-lg">
              Why Choose Our Valuation Service
            </h2>
            <p className="text-body-md text-secondary-text" data-design-text-token="body-md">
              Automated online estimates miss extensions, garden aspect, and local school catchments. Our Ahmedabad valuers combine real sold data with in-person insight.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-lg items-stretch">
            <article className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
              <span className="w-11 h-11 rounded bg-light-primary text-warm-gold flex items-center justify-center">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">analytics</span>
              </span>
              <h3 className="font-headline text-headline-sm text-deep-navy" data-design-text-token="headline-sm">Street-Level Comparables</h3>
              <p className="text-body-md text-light-on-surface-subtle" data-design-text-token="body-md">
                Every appraisal benchmarks recent Land Registry completions and active buyer demand across Bodakdev and Satellite.
              </p>
            </article>

            <article className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
              <span className="w-11 h-11 rounded bg-light-primary text-warm-gold flex items-center justify-center">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">verified</span>
              </span>
              <h3 className="font-headline text-headline-sm text-deep-navy" data-design-text-token="headline-sm">RICS-Aligned Guidance</h3>
              <p className="text-body-md text-light-on-surface-subtle" data-design-text-token="body-md">
                Clear, honest pricing strategies designed to achieve strong offers without leaving your property sitting on the market.
              </p>
            </article>

            <article className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
              <span className="w-11 h-11 rounded bg-light-primary text-warm-gold flex items-center justify-center">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">handshake</span>
              </span>
              <h3 className="font-headline text-headline-sm text-deep-navy" data-design-text-token="headline-sm">Zero Pressure Advice</h3>
              <p className="text-body-md text-light-on-surface-subtle" data-design-text-token="body-md">
                Whether you are selling this season, remortgaging, or exploring buy-to-let yields, our advice is completely obligation-free.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* How Valuation Works */}
      <section className="py-2xl border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-page-x-mobile md:px-page-x flex flex-col gap-xl">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-xs">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy" data-design-text-token="headline-lg">
              How Our Valuation Works
            </h2>
            <p className="text-body-md text-secondary-text" data-design-text-token="body-md">
              Three straightforward steps from online request to a written market appraisal.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-lg items-stretch">
            <div className="bg-light-surface border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
              <span className="w-10 h-10 rounded-full bg-primary-tint text-deep-navy flex items-center justify-center">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">edit_note</span>
              </span>
              <h3 className="font-title text-title-lg text-deep-navy" data-design-text-token="title-lg">Request Online</h3>
              <p className="text-body-md text-secondary-text" data-design-text-token="body-md">
                Share your address, property type, and preferred contact method in under two minutes.
              </p>
            </div>

            <div className="bg-light-surface border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
              <span className="w-10 h-10 rounded-full bg-primary-tint text-deep-navy flex items-center justify-center">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">home_work</span>
              </span>
              <h3 className="font-title text-title-lg text-deep-navy" data-design-text-token="title-lg">In-Person Visit</h3>
              <p className="text-body-md text-secondary-text" data-design-text-token="body-md">
                A senior Bodakdev valuer visits at your convenience to assess condition, plot, and upgrades.
              </p>
            </div>

            <div className="bg-light-surface border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
              <span className="w-10 h-10 rounded-full bg-primary-tint text-deep-navy flex items-center justify-center">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">description</span>
              </span>
              <h3 className="font-title text-title-lg text-deep-navy" data-design-text-token="title-lg">Written Valuation Report</h3>
              <p className="text-body-md text-secondary-text" data-design-text-token="body-md">
                Receive your tailored valuation range, comparable evidence, and recommended launch strategy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Valuation Request Form Section */}
      <section id="valuation-form-section" className="py-2xl">
        <div className="max-w-4xl mx-auto px-page-x-mobile md:px-page-x flex flex-col gap-xl">
          <div className="text-center flex flex-col gap-xs">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy" data-design-text-token="headline-lg">
              Request Your Free Valuation
            </h2>
            <p className="text-body-md text-secondary-text" data-design-text-token="body-md">
              Tell us about your property and how you would like our C.G. Road office to get in touch.
            </p>
          </div>

          <ServiceForm kind="Valuation" id="valuation-form" className="bg-light-surface border border-outline-variant rounded-md p-xl md:p-2xl shadow-sm flex flex-col gap-xl">

            {/* Form Error Banner */}
            

            {/* Part 1: Property Details */}
            <div className="flex flex-col gap-md">
              <h3 className="font-headline text-headline-sm text-deep-navy border-b border-outline-variant pb-sm" data-design-text-token="headline-sm">
                Property Details
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
                <label className="flex flex-col gap-xs md:col-span-2">
                  <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Property Address *</span>
                  <input name="address" id="val-address" type="text" required placeholder="e.g. 214 C.G. Road, Bodakdev" className="w-full rounded border border-outline bg-light-surface px-md py-2.5 text-body-md text-light-on-surface placeholder:text-secondary-text focus:border-deep-navy focus:ring-2 focus:ring-warm-gold focus:outline-none" />
                </label>

                <label className="flex flex-col gap-xs">
                  <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Postcode *</span>
                  <input name="postcode" id="val-postcode" type="text" required placeholder="e.g. 380054" className="w-full rounded border border-outline bg-light-surface px-md py-2.5 text-body-md text-light-on-surface placeholder:text-secondary-text focus:border-deep-navy focus:ring-2 focus:ring-warm-gold focus:outline-none" />
                </label>

                <label className="flex flex-col gap-xs">
                  <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Property Type *</span>
                  <select name="propertyType" defaultValue="Semi-Detached" id="val-type" className="w-full rounded border border-outline bg-light-surface px-md py-2.5 text-body-md text-light-on-surface focus:border-deep-navy focus:ring-2 focus:ring-warm-gold focus:outline-none">
                    <option value="Detached">Detached</option>
                    <option value="Semi-Detached">Semi-Detached</option>
                    <option value="Terraced">Terraced</option>
                    <option value="Bungalow">Bungalow</option>
                    <option value="Flat / Apartment">Flat / Apartment</option>
                    <option value="Commercial">Commercial</option>
                  </select>
                </label>

                <label className="flex flex-col gap-xs">
                  <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Number of Bedrooms</span>
                  <select name="bedrooms" defaultValue="3" id="val-beds" className="w-full rounded border border-outline bg-light-surface px-md py-2.5 text-body-md text-light-on-surface focus:border-deep-navy focus:ring-2 focus:ring-warm-gold focus:outline-none">
                    <option value="1">1 Bedroom</option>
                    <option value="2">2 Bedrooms</option>
                    <option value="3">3 Bedrooms</option>
                    <option value="4">4 Bedrooms</option>
                    <option value="5+">5+ Bedrooms</option>
                  </select>
                </label>

                <label className="flex flex-col gap-xs">
                  <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Number of Bathrooms</span>
                  <select name="Bathrooms" defaultValue="2" id="val-baths" className="w-full rounded border border-outline bg-light-surface px-md py-2.5 text-body-md text-light-on-surface focus:border-deep-navy focus:ring-2 focus:ring-warm-gold focus:outline-none">
                    <option value="1">1 Bathroom</option>
                    <option value="2">2 Bathrooms</option>
                    <option value="3">3 Bathrooms</option>
                    <option value="4+">4+ Bathrooms</option>
                  </select>
                </label>

                <label className="flex flex-col gap-xs md:col-span-2">
                  <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Property Condition</span>
                  <select name="Condition" defaultValue="Well Maintained" id="val-condition" className="w-full rounded border border-outline bg-light-surface px-md py-2.5 text-body-md text-light-on-surface focus:border-deep-navy focus:ring-2 focus:ring-warm-gold focus:outline-none">
                    <option value="Newly Renovated">Newly Renovated / Show-Home Standard</option>
                    <option value="Well Maintained">Good / Well Maintained</option>
                    <option value="Needs Modernisation">Dated / Needs Modernisation</option>
                    <option value="Development Opportunity">Refurbishment or Development Project</option>
                  </select>
                </label>

                <label className="flex flex-col gap-xs">
                  <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Estimated Value (Optional)</span>
                  <input name="Estimate" id="val-estimate" type="text" placeholder="e.g. ₹3.25 Cr" className="w-full rounded border border-outline bg-light-surface px-md py-2.5 text-body-md text-light-on-surface placeholder:text-secondary-text focus:border-deep-navy focus:ring-2 focus:ring-warm-gold focus:outline-none" />
                </label>

                <label className="flex flex-col gap-xs md:col-span-3">
                  <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Additional Information</span>
                  <textarea name="message" id="val-notes" rows="3" placeholder="Mention extensions, loft conversions, garden orientation, or your ideal timeframe..." className="w-full rounded border border-outline bg-light-surface px-md py-2.5 text-body-md text-light-on-surface placeholder:text-secondary-text focus:border-deep-navy focus:ring-2 focus:ring-warm-gold focus:outline-none"></textarea>
                </label>
              </div>
            </div>

            {/* Part 2: Owner Details */}
            <div className="flex flex-col gap-md">
              <h3 className="font-headline text-headline-sm text-deep-navy border-b border-outline-variant pb-sm" data-design-text-token="headline-sm">
                Owner Details
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
                <label className="flex flex-col gap-xs">
                  <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Full Name *</span>
                  <input name="name" defaultValue={user?.name || ''} id="val-name" type="text" required placeholder="e.g. Anita Patterson" className="w-full rounded border border-outline bg-light-surface px-md py-2.5 text-body-md text-light-on-surface placeholder:text-secondary-text focus:border-deep-navy focus:ring-2 focus:ring-warm-gold focus:outline-none" />
                </label>

                <label className="flex flex-col gap-xs">
                  <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Email Address *</span>
                  <input name="email" defaultValue={user?.email || ''} id="val-email" type="email" required placeholder="e.g. anita.p@mail.co.in" className="w-full rounded border border-outline bg-light-surface px-md py-2.5 text-body-md text-light-on-surface placeholder:text-secondary-text focus:border-deep-navy focus:ring-2 focus:ring-warm-gold focus:outline-none" />
                </label>

                <label className="flex flex-col gap-xs">
                  <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Phone Number *</span>
                  <input name="phone" defaultValue={user?.phone || ''} id="val-phone" type="tel" required placeholder="e.g. +91 98765 43238" className="w-full rounded border border-outline bg-light-surface px-md py-2.5 text-body-md text-light-on-surface placeholder:text-secondary-text focus:border-deep-navy focus:ring-2 focus:ring-warm-gold focus:outline-none" />
                </label>
              </div>

              <div className="flex flex-col gap-xs pt-xs">
                <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Preferred Contact Method</span>
                <div className="flex flex-wrap items-center gap-lg">
                  <label className="inline-flex items-center gap-xs cursor-pointer">
                    <input name="Contact" type="radio" value="Phone Call" defaultChecked className="border-outline text-deep-navy focus:ring-warm-gold" />
                    <span className="text-body-md text-light-on-surface" data-design-text-token="body-md">Phone Call</span>
                  </label>
                  <label className="inline-flex items-center gap-xs cursor-pointer">
                    <input name="Contact" type="radio" value="Email" className="border-outline text-deep-navy focus:ring-warm-gold" readOnly />
                    <span className="text-body-md text-light-on-surface" data-design-text-token="body-md">Email</span>
                  </label>
                  <label className="inline-flex items-center gap-xs cursor-pointer">
                    <input name="Contact" type="radio" value="WhatsApp" className="border-outline text-deep-navy focus:ring-warm-gold" readOnly />
                    <span className="text-body-md text-light-on-surface" data-design-text-token="body-md">WhatsApp</span>
                  </label>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-md pt-md border-t border-outline-variant">
              <span className="text-body-sm text-secondary-text" data-design-text-token="body-sm">Your details are kept strictly confidential.</span>
              <label>Preferred date<input className="w-full rounded" name="preferredDate" type="date" min={branchToday()} /></label><label>Valuation purpose<select className="w-full rounded" name="valuationType"><option>Sale</option><option>Letting</option><option>Both</option></select></label>
              <button type="submit" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="inline-flex items-center justify-center gap-sm px-xl py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-muted-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-gold transition-colors duration-state-change">
                <span data-design-text-token="label-lg">Submit Valuation Request</span>
              </button>
            </div>
          </ServiceForm>

          {/* Successful Submission Confirmation State (Hidden until submitted) */}
          
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="bg-light-surface border-t border-outline-variant py-2xl">
        <div className="max-w-7xl mx-auto px-page-x-mobile md:px-page-x flex flex-col gap-xl">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-xs">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy" data-design-text-token="headline-lg">
              Trusted by Bodakdev &amp; Satellite Homeowners
            </h2>
            <p className="text-body-md text-secondary-text" data-design-text-token="body-md">
              Real feedback from Ahmedabad sellers and landlords who started with a free valuation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-lg items-stretch">
            <article className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg flex flex-col justify-between gap-md h-full">
              <p className="text-body-md text-light-on-surface-subtle" data-design-text-token="body-md">
                &#34;Kavita gave us a realistic valuation backed by three recent C.G. Road sales. We accepted an offer within two weeks at 99% of asking price.&#34;
              </p>
              <div className="pt-sm border-t border-outline-variant">
                <p className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Margaret &amp; Rohan Hughes</p>
                <p className="text-body-sm text-secondary-text" data-design-text-token="body-sm">Sold in Bodakdev, Ahmedabad</p>
              </div>
            </article>

            <article className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg flex flex-col justify-between gap-md h-full">
              <p className="text-body-md text-light-on-surface-subtle" data-design-text-token="body-md">
                &#34;Clear, no-pressure rental appraisal for our Satellite semi. They explained current tenant demand and arranged viewings within days.&#34;
              </p>
              <div className="pt-sm border-t border-outline-variant">
                <p className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Anita Patterson</p>
                <p className="text-body-sm text-secondary-text" data-design-text-token="body-sm">Landlord in Satellite</p>
              </div>
            </article>

            <article className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg flex flex-col justify-between gap-md h-full">
              <p className="text-body-md text-light-on-surface-subtle" data-design-text-token="body-md">
                &#34;Much more accurate than online calculators. Their knowledge of Sabarmati Riverfront apartments made all the difference when pricing.&#34;
              </p>
              <div className="pt-sm border-t border-outline-variant">
                <p className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Graham Whittaker</p>
                <p className="text-body-sm text-secondary-text" data-design-text-token="body-sm">Sold at Sabarmati Riverfront</p>
              </div>
            </article>
          </div>
        </div>
      </section>

    </main>

    {/* Global Footer */}
    <Footer />

  </div></div>

  



    </>
  );
}






