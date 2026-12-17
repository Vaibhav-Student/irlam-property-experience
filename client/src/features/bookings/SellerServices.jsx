import Navbar from '../../shared/components/Navbar';
import Footer from '../../shared/components/Footer';
import ServiceForm from './ServiceForm';
import { useAuth } from '../../shared/context/useAuth';
import { useEffect } from 'react';
import semiLiverpoolRoad from '../../shared/assets/prop_semi_liverpool_rd.jpg';
import './SellerServices.css';
import CustomerSidebar from '../../shared/components/CustomerSidebar';

export default function SellerServices() {
  const { user } = useAuth();
  useEffect(() => {
    document.title = "Seller Services — Irlam Local Property Experience";
  }, []);

  return (
    <>

  <div className="customer-root min-h-[1024px] flex" data-stitch-vh="min-h-[1024px]===min-h-screen"><CustomerSidebar /><div className="customer-main flex-1 flex flex-col min-w-0">

    <Navbar />

    <main className="flex-1 bg-light-surface-subtle">
      {/* Hero */}
      <section className="relative bg-deep-navy overflow-hidden">
        <img src={semiLiverpoolRoad} alt="Period cottage for sale in Satellite, Ahmedabad" className="absolute inset-0 w-full h-full object-cover opacity-35" />
        <div className="relative z-10 max-w-7xl mx-auto px-page-x-mobile md:px-page-x py-3xl">
          <div className="max-w-2xl flex flex-col gap-md">
            <span className="inline-flex items-center px-md py-1 rounded-full bg-accent-subtle text-on-accent-subtle font-label text-label-sm self-start" data-design-text-token="label-sm">For Homeowners in Ahmedabad</span>
            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-primary text-balance" data-design-text-token="display-lg">Seller Services</h1>
            <p className="text-body-lg text-primary-tint text-pretty" data-design-text-token="body-lg">
              From accurate street-level valuations and editorial marketing to accompanied viewings and dedicated completion support, we help Bodakdev &amp; Satellite sellers move smoothly.
            </p>
            <div className="pt-sm flex flex-wrap gap-md">
              <a href="#seller-enquiry" data-component-id="button-accent" data-component-type="button" data-component-variant="secondary" className="px-xl py-3 rounded bg-warm-gold text-on-accent font-label text-label-lg hover:bg-accent-subtle">
                <span data-design-text-token="label-lg">Book a Seller Consultation</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Service Cards */}
      <section className="bg-light-surface border-b border-outline-variant py-2xl">
        <div className="max-w-7xl mx-auto px-page-x-mobile md:px-page-x flex flex-col gap-xl">
          <div className="max-w-2xl flex flex-col gap-xs">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy" data-design-text-token="headline-lg">End-to-End Selling Expertise</h2>
            <p className="text-body-md text-secondary-text" data-design-text-token="body-md">Every service designed to maximise your final sale price and shorten time to exchange.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-lg items-stretch">
            <article className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
              <span className="w-10 h-10 rounded bg-light-primary text-warm-gold flex items-center justify-center"><span className="material-symbols-outlined" aria-hidden="true">analytics</span></span>
              <h3 className="font-headline text-headline-sm text-deep-navy" data-design-text-token="headline-sm">Property Valuation</h3>
              <p className="text-body-sm text-light-on-surface-subtle" data-design-text-token="body-sm">Evidence-backed appraisals using real Ahmedabad sold prices and active buyer demand.</p>
            </article>
            <article className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
              <span className="w-10 h-10 rounded bg-light-primary text-warm-gold flex items-center justify-center"><span className="material-symbols-outlined" aria-hidden="true">photo_camera</span></span>
              <h3 className="font-headline text-headline-sm text-deep-navy" data-design-text-token="headline-sm">Marketing Services</h3>
              <p className="text-body-sm text-light-on-surface-subtle" data-design-text-token="body-sm">Editorial photography, measured floor plans, and featured Rightmove &amp; Zoopla exposure.</p>
            </article>
            <article className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
              <span className="w-10 h-10 rounded bg-light-primary text-warm-gold flex items-center justify-center"><span className="material-symbols-outlined" aria-hidden="true">key</span></span>
              <h3 className="font-headline text-headline-sm text-deep-navy" data-design-text-token="headline-sm">Property Viewings</h3>
              <p className="text-body-sm text-light-on-surface-subtle" data-design-text-token="body-sm">Pre-qualified buyers accompanied by our experienced negotiators, seven days a week.</p>
            </article>
            <article className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
              <span className="w-10 h-10 rounded bg-light-primary text-warm-gold flex items-center justify-center"><span className="material-symbols-outlined" aria-hidden="true">handshake</span></span>
              <h3 className="font-headline text-headline-sm text-deep-navy" data-design-text-token="headline-sm">Seller Support</h3>
              <p className="text-body-sm text-light-on-surface-subtle" data-design-text-token="body-sm">Proactive sales progression chasing solicitors and chains all the way to completion.</p>
            </article>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-2xl border-b border-outline-variant">
        <div className="max-w-4xl mx-auto px-page-x-mobile md:px-page-x flex flex-col gap-lg">
          <h2 className="font-headline text-headline-md text-deep-navy text-center" data-design-text-token="headline-md">Seller FAQs</h2>
          <div className="flex flex-col gap-sm">
            <details open className="bg-light-surface border border-outline-variant rounded-md p-lg">
              <summary className="font-label text-label-lg text-deep-navy cursor-pointer">How do you qualify buyers before they view my home?</summary>
              <p className="text-body-md text-secondary-text pt-sm" data-design-text-token="body-md">We verify each viewer&#39;s buying position, chain status, and Mortgage in Principle before confirming an appointment.</p>
            </details>
            <details className="bg-light-surface border border-outline-variant rounded-md p-lg">
              <summary className="font-label text-label-lg text-deep-navy cursor-pointer">Are there any upfront marketing fees?</summary>
              <p className="text-body-md text-secondary-text pt-sm" data-design-text-token="body-md">No. We operate on a transparent No Sale, No Fee basis with photography and floor plans included.</p>
            </details>
          </div>
        </div>
      </section>

      {/* Seller Enquiry Form */}
      <section id="seller-enquiry" className="py-2xl">
        <div className="max-w-3xl mx-auto px-page-x-mobile md:px-page-x">
          <ServiceForm kind="Sell" className="bg-light-surface border border-outline-variant rounded-md p-xl shadow-sm flex flex-col gap-md">
            <h2 className="font-headline text-headline-md text-deep-navy" data-design-text-token="headline-md">Seller Enquiry Form</h2>
            <p className="text-body-sm text-secondary-text" data-design-text-token="body-sm">Arrange a free valuation or speak with Kavita Patel about selling your Ahmedabad property.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <label className="flex flex-col gap-xs"><span className="font-label text-label-md text-deep-navy">Full Name *</span><input name="name" defaultValue={user?.name || ''} type="text" required placeholder="Your full name" className="rounded border border-outline px-md py-2.5 text-body-md" /></label>
              <label className="flex flex-col gap-xs"><span className="font-label text-label-md text-deep-navy">Email Address *</span><input name="email" defaultValue={user?.email || ''} type="email" required placeholder="you@mail.co.in" className="rounded border border-outline px-md py-2.5 text-body-md" /></label>
              <label className="flex flex-col gap-xs"><span className="font-label text-label-md text-deep-navy">Phone Number *</span><input name="phone" defaultValue={user?.phone || ''} type="tel" required placeholder="+91 98765 43239" className="rounded border border-outline px-md py-2.5 text-body-md" /></label>
              <label className="flex flex-col gap-xs"><span className="font-label text-label-md text-deep-navy">Postcode *</span><input name="postcode" type="text" required placeholder="380054" className="rounded border border-outline px-md py-2.5 text-body-md" /></label>
              <label className="flex flex-col gap-xs md:col-span-2"><span className="font-label text-label-md text-deep-navy">Property Details &amp; Timeframe</span><textarea name="message" rows="3" placeholder="Tell us about your home and when you are hoping to move..." className="rounded border border-outline px-md py-2.5 text-body-md"></textarea></label>
            </div>
            <button type="submit" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="self-end px-xl py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-muted-blue">
              <span data-design-text-token="label-lg">Submit Seller Enquiry</span>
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






