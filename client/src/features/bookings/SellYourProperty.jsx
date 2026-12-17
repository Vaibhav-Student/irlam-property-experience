import { branchToday } from '../../shared/utils/bookingTime';
import Navbar from '../../shared/components/Navbar';
import Footer from '../../shared/components/Footer';
import ServiceForm from './ServiceForm';
import { useAuth } from '../../shared/context/useAuth';
import { useEffect } from 'react';
import detachedCadishead from '../../shared/assets/prop_detached_cadishead.jpg';
import heroIrlamHome from '../../shared/assets/hero_irlam_home.jpg';
import './SellYourProperty.css';
import CustomerSidebar from '../../shared/components/CustomerSidebar';

export default function SellYourProperty() {
  const { user } = useAuth();
  useEffect(() => {
    document.title = "Sell Your Property — Irlam Local Property Experience";
  }, []);

  return (
    <>

  <div className="customer-root min-h-[1024px] flex" data-stitch-vh="min-h-[1024px]===min-h-screen"><CustomerSidebar /><div className="customer-main flex-1 flex flex-col min-w-0">

    {/* Global Sticky Header & Navigation */}
    <Navbar />

    <main className="flex-1 bg-light-surface-subtle">

      {/* 1. Hero Section with Premium UK House Photography */}
      <section className="relative bg-deep-navy overflow-hidden">
        <img src={detachedCadishead} alt="Detached UK family property in Satellite, Ahmedabad" className="absolute inset-0 w-full h-full object-cover opacity-35" />
        <div className="relative z-10 max-w-7xl mx-auto px-page-x-mobile md:px-page-x py-3xl">
          <div className="max-w-2xl flex flex-col gap-md">
            <span className="inline-flex items-center gap-xs px-md py-1 rounded-full bg-accent-subtle text-on-accent-subtle font-label text-label-sm self-start" data-design-text-token="label-sm">
              Bodakdev &amp; Satellite Sales Specialists
            </span>
            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-primary text-balance" data-design-text-token="display-lg">
              Sell Your Property with Confidence
            </h1>
            <p className="text-body-lg text-primary-tint text-pretty" data-design-text-token="body-lg">
              Achieve the strongest price for your Ahmedabad home with bespoke photography, qualified local buyers, and dedicated sales progression from our C.G. Road team.
            </p>
            <div className="pt-sm flex flex-wrap items-center gap-md">
              <a href="#sell-valuation-form" data-component-id="button-accent" data-component-type="button" data-component-variant="secondary" className="inline-flex items-center justify-center gap-sm px-xl py-3 rounded bg-warm-gold text-on-accent font-label text-label-lg hover:bg-accent-subtle transition-colors duration-state-change">
                <span data-design-text-token="label-lg">Request Free Valuation</span>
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

      {/* 2. Why Sell With Us */}
      <section className="bg-light-surface border-b border-outline-variant py-2xl">
        <div className="max-w-7xl mx-auto px-page-x-mobile md:px-page-x flex flex-col gap-xl">
          <div className="max-w-2xl flex flex-col gap-xs">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy" data-design-text-token="headline-lg">
              Why Sell With Us
            </h2>
            <p className="text-body-md text-secondary-text" data-design-text-token="body-md">
              Local knowledge, transparent fees, and active buyer matching across Bodakdev, Satellite, and Chandkheda.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-lg items-stretch">
            <article className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
              <span className="font-headline text-headline-md text-deep-navy tabular-nums" data-design-text-token="headline-md">98.4%</span>
              <h3 className="font-title text-title-lg text-deep-navy" data-design-text-token="title-lg">Asking Price Achieved</h3>
              <p className="text-body-md text-light-on-surface-subtle" data-design-text-token="body-md">
                Accurate launch pricing backed by street-level Ahmedabad comparables prevents price reductions and attracts serious offers.
              </p>
            </article>

            <article className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
              <span className="font-headline text-headline-md text-deep-navy tabular-nums" data-design-text-token="headline-md">1,400+</span>
              <h3 className="font-title text-title-lg text-deep-navy" data-design-text-token="title-lg">Registered Local Buyers</h3>
              <p className="text-body-md text-light-on-surface-subtle" data-design-text-token="body-md">
                Proceedable buyers actively searching for family homes, cottages, and apartments near Bodakdev Station and Satellite.
              </p>
            </article>

            <article className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
              <span className="font-headline text-headline-md text-deep-navy tabular-nums" data-design-text-token="headline-md">No Sale, No Fee</span>
              <h3 className="font-title text-title-lg text-deep-navy" data-design-text-token="title-lg">Transparent Agency Terms</h3>
              <p className="text-body-md text-light-on-surface-subtle" data-design-text-token="body-md">
                Clear written fee agreements with zero upfront marketing charges and dedicated solicitor-to-completion chasing.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 3. Our Selling Process */}
      <section className="py-2xl border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-page-x-mobile md:px-page-x flex flex-col gap-xl">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-xs">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy" data-design-text-token="headline-lg">
              Our Selling Process
            </h2>
            <p className="text-body-md text-secondary-text" data-design-text-token="body-md">
              A structured, stress-free journey from initial valuation to handing over the keys.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg items-stretch">
            <div className="bg-light-surface border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
              <span className="w-10 h-10 rounded-full bg-primary-tint text-deep-navy flex items-center justify-center">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">calculate</span>
              </span>
              <h3 className="font-title text-title-md text-deep-navy" data-design-text-token="title-md">Free Market Appraisal</h3>
              <p className="text-body-sm text-secondary-text" data-design-text-token="body-sm">In-person valuation with recent Ahmedabad sold prices and launch strategy.</p>
            </div>

            <div className="bg-light-surface border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
              <span className="w-10 h-10 rounded-full bg-primary-tint text-deep-navy flex items-center justify-center">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">photo_camera</span>
              </span>
              <h3 className="font-title text-title-md text-deep-navy" data-design-text-token="title-md">Bespoke Marketing</h3>
              <p className="text-body-sm text-secondary-text" data-design-text-token="body-sm">Editorial photography, floor plans, and major UK portal launch.</p>
            </div>

            <div className="bg-light-surface border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
              <span className="w-10 h-10 rounded-full bg-primary-tint text-deep-navy flex items-center justify-center">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">key</span>
              </span>
              <h3 className="font-title text-title-md text-deep-navy" data-design-text-token="title-md">Accompanied Viewings</h3>
              <p className="text-body-sm text-secondary-text" data-design-text-token="body-sm">Every viewer is pre-qualified and accompanied by our local team.</p>
            </div>

            <div className="bg-light-surface border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
              <span className="w-10 h-10 rounded-full bg-primary-tint text-deep-navy flex items-center justify-center">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">task_alt</span>
              </span>
              <h3 className="font-title text-title-md text-deep-navy" data-design-text-token="title-md">Sales Progression</h3>
              <p className="text-body-sm text-secondary-text" data-design-text-token="body-sm">Weekly updates with solicitors and mortgage brokers until completion.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Property Marketing Services & 5. Professional Agent Support */}
      <section className="bg-light-surface border-b border-outline-variant py-2xl">
        <div className="max-w-7xl mx-auto px-page-x-mobile md:px-page-x grid grid-cols-1 lg:grid-cols-12 gap-2xl items-center">
          <div className="lg:col-span-6 rounded-md overflow-hidden border border-outline-variant shadow-sm">
            <img src={heroIrlamHome} alt="Editorial interior photography for Bodakdev property marketing" className="w-full h-96 object-cover" />
          </div>

          <div className="lg:col-span-6 flex flex-col gap-lg">
            <div className="flex flex-col gap-xs">
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy" data-design-text-token="headline-lg">
                Premium Property Marketing &amp; Agent Support
              </h2>
              <p className="text-body-md text-secondary-text" data-design-text-token="body-md">
                First impressions sell homes. Every instruction includes full-suite visual presentation and a dedicated senior agent.
              </p>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-md text-body-md text-light-on-surface-subtle">
              <li className="flex items-center gap-xs"><span className="material-symbols-outlined text-status-success" aria-hidden="true">check_circle</span> Editorial DSLR Photography</li>
              <li className="flex items-center gap-xs"><span className="material-symbols-outlined text-status-success" aria-hidden="true">check_circle</span> Measured 2D Floor Plans</li>
              <li className="flex items-center gap-xs"><span className="material-symbols-outlined text-status-success" aria-hidden="true">check_circle</span> Rightmove &amp; Zoopla Featured</li>
              <li className="flex items-center gap-xs"><span className="material-symbols-outlined text-status-success" aria-hidden="true">check_circle</span> Ahmedabad Social &amp; Email Alerts</li>
            </ul>

            {/* Agent Support Card */}
            <div className="bg-light-surface-subtle border border-outline-variant rounded-md p-md flex flex-col sm:flex-row sm:items-center justify-between gap-md">
              <div className="flex items-center gap-md">
                <img src={heroIrlamHome} alt="Kavita Patel, Senior Valuer" className="w-14 h-14 rounded-full object-cover border border-outline-variant shrink-0" />
                <div className="flex flex-col">
                  <span className="font-headline text-title-md text-deep-navy" data-design-text-token="title-md">Kavita Patel</span>
                  <span className="text-body-sm text-secondary-text" data-design-text-token="body-sm">Senior Valuer &amp; Sales Director • Ahmedabad Specialist</span>
                </div>
              </div>
              <a href="#sell-valuation-form" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="px-md py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-muted-blue transition-colors duration-state-change text-center">
                <span data-design-text-token="label-md">Speak with Kavita</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Customer Testimonials */}
      <section className="py-2xl border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-page-x-mobile md:px-page-x flex flex-col gap-xl">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-xs">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy" data-design-text-token="headline-lg">
              What Local Sellers Say
            </h2>
            <p className="text-body-md text-secondary-text" data-design-text-token="body-md">
              Verified reviews from homeowners across Bodakdev and Satellite.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-lg items-stretch">
            <article className="bg-light-surface border border-outline-variant rounded-md p-lg flex flex-col justify-between gap-md h-full shadow-sm">
              <p className="text-body-md text-light-on-surface-subtle" data-design-text-token="body-md">
                &#34;The photography and floor plan made our Victorian semi stand out immediately. We had six viewings on the first Saturday and two strong offers.&#34;
              </p>
              <div className="pt-sm border-t border-outline-variant">
                <p className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Margaret &amp; Rohan Hughes</p>
                <p className="text-body-sm text-secondary-text" data-design-text-token="body-sm">C.G. Road, Bodakdev</p>
              </div>
            </article>

            <article className="bg-light-surface border border-outline-variant rounded-md p-lg flex flex-col justify-between gap-md h-full shadow-sm">
              <p className="text-body-md text-light-on-surface-subtle" data-design-text-token="body-md">
                &#34;Their sales progression team kept our chain moving when solicitors slowed down. Friendly, honest, and always easy to reach.&#34;
              </p>
              <div className="pt-sm border-t border-outline-variant">
                <p className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Neil &amp; Priya Patel</p>
                <p className="text-body-sm text-secondary-text" data-design-text-token="body-sm">Judges Bungalow Road, Satellite</p>
              </div>
            </article>

            <article className="bg-light-surface border border-outline-variant rounded-md p-lg flex flex-col justify-between gap-md h-full shadow-sm">
              <p className="text-body-md text-light-on-surface-subtle" data-design-text-token="body-md">
                &#34;Sold our Chandkheda bungalow smoothly with zero stress. Knowing the local buyers already on their books saved weeks.&#34;
              </p>
              <div className="pt-sm border-t border-outline-variant">
                <p className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Arthur &amp; Brenda Shaw</p>
                <p className="text-body-sm text-secondary-text" data-design-text-token="body-sm">Chandkheda, WA3</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 7. Frequently Asked Questions */}
      <section className="bg-light-surface border-b border-outline-variant py-2xl">
        <div className="max-w-4xl mx-auto px-page-x-mobile md:px-page-x flex flex-col gap-xl">
          <div className="text-center flex flex-col gap-xs">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy" data-design-text-token="headline-lg">
              Frequently Asked Questions
            </h2>
            <p className="text-body-md text-secondary-text" data-design-text-token="body-md">
              Answers to common questions from homeowners preparing to sell in Ahmedabad.
            </p>
          </div>

          <div className="flex flex-col gap-sm">
            <details open className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg">
              <summary className="font-label text-label-lg text-deep-navy cursor-pointer">How much does a property valuation cost?</summary>
              <p className="text-body-md text-secondary-text pt-sm" data-design-text-token="body-md">
                Our market appraisals are 100% free and carry no obligation to instruct us. You will receive a clear written valuation and comparable sales evidence.
              </p>
            </details>

            <details className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg">
              <summary className="font-label text-label-lg text-deep-navy cursor-pointer">How long does it take to sell a home in Bodakdev &amp; Satellite?</summary>
              <p className="text-body-md text-secondary-text pt-sm" data-design-text-token="body-md">
                Well-priced family homes in Ahmedabad typically agree a sale within 3 to 5 weeks of launch, with legal conveyancing taking around 10 to 12 weeks to completion.
              </p>
            </details>

            <details className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg">
              <summary className="font-label text-label-lg text-deep-navy cursor-pointer">Do I need an Energy Performance Certificate (EPC) before marketing?</summary>
              <p className="text-body-md text-secondary-text pt-sm" data-design-text-token="body-md">
                Yes, UK regulations require an EPC to be commissioned before marketing begins. Our team can arrange a certified local assessor for you within 48 hours.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* 8. Property Valuation Request Form */}
      <section id="sell-valuation-form" className="py-2xl border-b border-outline-variant">
        <div className="max-w-4xl mx-auto px-page-x-mobile md:px-page-x flex flex-col gap-xl">
          <div className="text-center flex flex-col gap-xs">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy" data-design-text-token="headline-lg">
              Book Your Free Seller Valuation
            </h2>
            <p className="text-body-md text-secondary-text" data-design-text-token="body-md">
              Complete your details below and Kavita Patel will contact you to arrange a convenient visit.
            </p>
          </div>

          <ServiceForm kind="Sale" id="seller-val-form" className="bg-light-surface border border-outline-variant rounded-md p-xl shadow-sm flex flex-col gap-lg">
            

            <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
              <label className="flex flex-col gap-xs md:col-span-2">
                <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Property Address *</span>
                <input name="address" id="sell-address" type="text" required placeholder="e.g. 214 C.G. Road, Bodakdev" className="w-full rounded border border-outline bg-light-surface px-md py-2.5 text-body-md text-light-on-surface focus:border-deep-navy focus:ring-2 focus:ring-warm-gold focus:outline-none" />
              </label>

              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Postcode *</span>
                <input name="postcode" id="sell-postcode" type="text" required placeholder="e.g. 380054" className="w-full rounded border border-outline bg-light-surface px-md py-2.5 text-body-md text-light-on-surface focus:border-deep-navy focus:ring-2 focus:ring-warm-gold focus:outline-none" />
              </label>

              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Property Type</span>
                <select name="propertyType" className="w-full rounded border border-outline bg-light-surface px-md py-2.5 text-body-md text-light-on-surface focus:border-deep-navy focus:ring-2 focus:ring-warm-gold focus:outline-none">
                  <option>Semi-Detached</option>
                  <option>Detached</option>
                  <option>Terraced</option>
                  <option>Bungalow</option>
                  <option>Flat / Apartment</option>
                </select>
              </label>

              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Bedrooms</span>
                <select name="bedrooms" defaultValue="3 Bedrooms" className="w-full rounded border border-outline bg-light-surface px-md py-2.5 text-body-md text-light-on-surface focus:border-deep-navy focus:ring-2 focus:ring-warm-gold focus:outline-none">
                  <option>2 Bedrooms</option>
                  <option>3 Bedrooms</option>
                  <option>4 Bedrooms</option>
                  <option>5+ Bedrooms</option>
                </select>
              </label>

              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Full Name *</span>
                <input name="name" defaultValue={user?.name || ''} id="sell-name" type="text" required placeholder="Your full name" className="w-full rounded border border-outline bg-light-surface px-md py-2.5 text-body-md text-light-on-surface focus:border-deep-navy focus:ring-2 focus:ring-warm-gold focus:outline-none" />
              </label>

              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Email Address *</span>
                <input name="email" defaultValue={user?.email || ''} id="sell-email" type="email" required placeholder="you@mail.co.in" className="w-full rounded border border-outline bg-light-surface px-md py-2.5 text-body-md text-light-on-surface focus:border-deep-navy focus:ring-2 focus:ring-warm-gold focus:outline-none" />
              </label>

              <label className="flex flex-col gap-xs md:col-span-2">
                <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Phone Number *</span>
                <input name="phone" defaultValue={user?.phone || ''} id="sell-phone" type="tel" required placeholder="+91 98765 43240" className="w-full rounded border border-outline bg-light-surface px-md py-2.5 text-body-md text-light-on-surface focus:border-deep-navy focus:ring-2 focus:ring-warm-gold focus:outline-none" />
              </label>
            </div>

            <div className="flex justify-end pt-sm border-t border-outline-variant">
              <label>Preferred date<input className="w-full rounded" name="preferredDate" type="date" min={branchToday()} /></label>
              <button type="submit" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="px-xl py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-muted-blue transition-colors duration-state-change">
                <span data-design-text-token="label-lg">Submit Valuation Request</span>
              </button>
            </div>
          </ServiceForm>

          
        </div>
      </section>

      {/* 9. Contact Section */}
      <section id="contact-section" className="bg-light-surface py-2xl">
        <div className="max-w-7xl mx-auto px-page-x-mobile md:px-page-x">
          <div className="bg-light-primary text-light-on-primary rounded-md p-xl md:p-2xl flex flex-col lg:flex-row lg:items-center justify-between gap-lg">
            <div className="flex flex-col gap-xs max-w-xl">
              <h2 className="font-headline text-headline-md text-light-on-primary" data-design-text-token="headline-md">
                Prefer to Talk Through Your Move?
              </h2>
              <p className="text-body-md text-primary-tint" data-design-text-token="body-md">
                Visit our branch at 428 C.G. Road, Bodakdev, or call our valuations desk Monday to Saturday.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-md">
              <a href="tel:+917948904820" data-component-id="button-accent" data-component-type="button" data-component-variant="secondary" className="inline-flex items-center gap-xs px-lg py-3 rounded bg-warm-gold text-on-accent font-label text-label-lg hover:bg-accent-subtle transition-colors duration-state-change tabular-nums">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">call</span>
                <span data-design-text-token="label-lg">+91 79 4890 4820</span>
              </a>
              <a href="mailto:hello@irlamproperty.in" className="inline-flex items-center gap-xs px-lg py-3 rounded border border-primary-tint text-light-on-primary font-label text-label-lg hover:bg-muted-blue transition-colors duration-state-change">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">mail</span>
                <span data-design-text-token="label-lg">Email Valuations Team</span>
              </a>
            </div>
          </div>
        </div>
      </section>

    </main>

    {/* Existing Website Footer */}
    <Footer />

  </div></div>

  



    </>
  );
}






