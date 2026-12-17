import Navbar from '../../shared/components/Navbar';
import Footer from '../../shared/components/Footer';
import ServiceForm from './ServiceForm';
import { useAuth } from '../../shared/context/useAuth';
import { useEffect } from 'react';
import semiLiverpoolRoad from '../../shared/assets/prop_semi_liverpool_rd.jpg';
import './BuyerServices.css';
import CustomerSidebar from '../../shared/components/CustomerSidebar';

export default function BuyerServices() {
  const { user } = useAuth();
  useEffect(() => {
    document.title = "Buyer Services — Irlam Local Property Experience";
  }, []);

  return (
    <>

  <div className="customer-root min-h-[1024px] flex" data-stitch-vh="min-h-[1024px]===min-h-screen"><CustomerSidebar /><div className="customer-main flex-1 flex flex-col min-w-0">

    <Navbar />

    <main className="flex-1 bg-light-surface-subtle">
      {/* Hero */}
      <section className="relative bg-deep-navy overflow-hidden">
        <img src={semiLiverpoolRoad} alt="Victorian family home for sale on C.G. Road, Bodakdev" className="absolute inset-0 w-full h-full object-cover opacity-35" />
        <div className="relative z-10 max-w-7xl mx-auto px-page-x-mobile md:px-page-x py-3xl">
          <div className="max-w-2xl flex flex-col gap-md">
            <span className="inline-flex items-center px-md py-1 rounded-full bg-accent-subtle text-on-accent-subtle font-label text-label-sm self-start" data-design-text-token="label-sm">For Homebuyers in Ahmedabad</span>
            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-primary text-balance" data-design-text-token="display-lg">Buyer Services</h1>
            <p className="text-body-lg text-primary-tint text-pretty" data-design-text-token="body-lg">
              Whether you are a first-time buyer or upsizing in Bodakdev and Satellite, our local team guides you from property search and viewings through mortgage introductions and completion.
            </p>
            <div className="pt-sm flex flex-wrap gap-md">
              <a href="#buyer-enquiry" data-component-id="button-accent" data-component-type="button" data-component-variant="secondary" className="px-xl py-3 rounded bg-warm-gold text-on-accent font-label text-label-lg hover:bg-accent-subtle">
                <span data-design-text-token="label-lg">Register Buyer Requirements</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Service Cards */}
      <section className="bg-light-surface border-b border-outline-variant py-2xl">
        <div className="max-w-7xl mx-auto px-page-x-mobile md:px-page-x flex flex-col gap-xl">
          <div className="max-w-2xl flex flex-col gap-xs">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy" data-design-text-token="headline-lg">How We Help You Buy</h2>
            <p className="text-body-md text-secondary-text" data-design-text-token="body-md">Tailored search assistance, accompanied viewings, and financial introductions.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-lg items-stretch">
            <article className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
              <span className="w-10 h-10 rounded bg-light-primary text-warm-gold flex items-center justify-center"><span className="material-symbols-outlined" aria-hidden="true">compass_calibration</span></span>
              <h3 className="font-headline text-headline-sm text-deep-navy" data-design-text-token="headline-sm">Buying Guidance</h3>
              <p className="text-body-sm text-light-on-surface-subtle" data-design-text-token="body-sm">Honest advice on Ahmedabad streets, school catchments, rail links, and local sold values.</p>
            </article>
            <article className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
              <span className="w-10 h-10 rounded bg-light-primary text-warm-gold flex items-center justify-center"><span className="material-symbols-outlined" aria-hidden="true">manage_search</span></span>
              <h3 className="font-headline text-headline-sm text-deep-navy" data-design-text-token="headline-sm">Search Assistance</h3>
              <p className="text-body-sm text-light-on-surface-subtle" data-design-text-token="body-sm">Priority alerts on upcoming homes matching your bedrooms, garden, and parking criteria.</p>
            </article>
            <article className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
              <span className="w-10 h-10 rounded bg-light-primary text-warm-gold flex items-center justify-center"><span className="material-symbols-outlined" aria-hidden="true">visibility</span></span>
              <h3 className="font-headline text-headline-sm text-deep-navy" data-design-text-token="headline-sm">Viewing Support</h3>
              <p className="text-body-sm text-light-on-surface-subtle" data-design-text-token="body-sm">Accompanied first and second viewings with floor plans, EPCs, and tenure details.</p>
            </article>
            <article className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
              <span className="w-10 h-10 rounded bg-light-primary text-warm-gold flex items-center justify-center"><span className="material-symbols-outlined" aria-hidden="true">account_balance</span></span>
              <h3 className="font-headline text-headline-sm text-deep-navy" data-design-text-token="headline-sm">Mortgage &amp; Finance</h3>
              <p className="text-body-sm text-light-on-surface-subtle" data-design-text-token="body-sm">Introductions to independent whole-of-market mortgage brokers and local conveyancers.</p>
            </article>
          </div>
        </div>
      </section>

      {/* Buying Process & FAQs */}
      <section className="py-2xl border-b border-outline-variant">
        <div className="max-w-4xl mx-auto px-page-x-mobile md:px-page-x flex flex-col gap-lg">
          <h2 className="font-headline text-headline-md text-deep-navy text-center" data-design-text-token="headline-md">Buyer FAQs</h2>
          <div className="flex flex-col gap-sm">
            <details open className="bg-light-surface border border-outline-variant rounded-md p-lg">
              <summary className="font-label text-label-lg text-deep-navy cursor-pointer">Do I need a Mortgage in Principle before making an offer?</summary>
              <p className="text-body-md text-secondary-text pt-sm" data-design-text-token="body-md">Having a Mortgage Agreement in Principle (AIP) and proof of deposit puts you in the strongest position when negotiating with sellers.</p>
            </details>
            <details className="bg-light-surface border border-outline-variant rounded-md p-lg">
              <summary className="font-label text-label-lg text-deep-navy cursor-pointer">Can you introduce me to a mortgage advisor?</summary>
              <p className="text-body-md text-secondary-text pt-sm" data-design-text-token="body-md">Yes—tick the mortgage consultation option in the form below and we will arrange a free initial call with an independent UK broker.</p>
            </details>
          </div>
        </div>
      </section>

      {/* Buyer & Mortgage Enquiry Form */}
      <section id="buyer-enquiry" className="py-2xl">
        <div className="max-w-3xl mx-auto px-page-x-mobile md:px-page-x">
          <ServiceForm kind="Buyer" className="bg-light-surface border border-outline-variant rounded-md p-xl shadow-sm flex flex-col gap-md">
            <h2 className="font-headline text-headline-md text-deep-navy" data-design-text-token="headline-md">Buyer &amp; Mortgage Enquiry Form</h2>
            <p className="text-body-sm text-secondary-text" data-design-text-token="body-sm">Register your buying criteria or request a mortgage &amp; financial service consultation.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <label className="flex flex-col gap-xs"><span className="font-label text-label-md text-deep-navy">Full Name *</span><input name="name" defaultValue={user?.name || ''} type="text" required placeholder="Your full name" className="rounded border border-outline px-md py-2.5 text-body-md" /></label>
              <label className="flex flex-col gap-xs"><span className="font-label text-label-md text-deep-navy">Email Address *</span><input name="email" defaultValue={user?.email || ''} type="email" required placeholder="you@mail.co.in" className="rounded border border-outline px-md py-2.5 text-body-md" /></label>
              <label className="flex flex-col gap-xs"><span className="font-label text-label-md text-deep-navy">Phone Number *</span><input name="phone" defaultValue={user?.phone || ''} type="tel" required placeholder="+91 98765 43222" className="rounded border border-outline px-md py-2.5 text-body-md" /></label>
              <label className="flex flex-col gap-xs"><span className="font-label text-label-md text-deep-navy">Target Budget</span><select name="Budget" className="rounded border border-outline px-md py-2.5 text-body-md"><option>Up to ₹2.5 Cr</option><option>₹2.5 Cr – ₹4 Cr</option><option>₹4 Cr+</option></select></label>
              <label className="flex items-center gap-sm md:col-span-2 cursor-pointer"><input name="Mortgage consultation" type="checkbox" className="rounded border-outline text-deep-navy" /><span className="text-body-sm text-deep-navy">I would also like a free mortgage &amp; financial service consultation</span></label>
              <label className="flex flex-col gap-xs md:col-span-2"><span className="font-label text-label-md text-deep-navy">Search Requirements</span><textarea name="message" rows="3" placeholder="Preferred Ahmedabad locations, bedrooms, chain position..." className="rounded border border-outline px-md py-2.5 text-body-md"></textarea></label>
            </div>
            <button type="submit" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="self-end px-xl py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-muted-blue">
              <span data-design-text-token="label-lg">Submit Buyer Enquiry</span>
            </button>
          </ServiceForm>
        </div>
      </section>
    </main>

    <Footer />
  </div></div>



    </>
  );
}






