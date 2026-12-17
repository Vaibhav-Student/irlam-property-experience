import Navbar from '../../shared/components/Navbar';
import Footer from '../../shared/components/Footer';
import ServiceForm from './ServiceForm';
import { useAuth } from '../../shared/context/useAuth';
import { useEffect } from 'react';
import heroIrlamHome from '../../shared/assets/hero_irlam_home.jpg';
import './MortgageFinancialServicesEnquiry.css';
import CustomerSidebar from '../../shared/components/CustomerSidebar';

export default function MortgageFinancialServicesEnquiry() {
  const { user } = useAuth();
  useEffect(() => {
    document.title = "Mortgage &amp; Financial Services Enquiry — Irlam Local Property Experience";
  }, []);

  return (
    <>

  <div className="customer-root min-h-[1024px] flex" data-stitch-vh="min-h-[1024px]===min-h-screen"><CustomerSidebar /><div className="customer-main flex-1 flex flex-col min-w-0">

    {/* Global Sticky Header & Navigation */}
    <Navbar />

    <main className="flex-1 bg-light-surface-subtle">

      {/* Professional Hero Section */}
      <section className="relative bg-deep-navy overflow-hidden">
        <img src={heroIrlamHome} alt="Modern living room in an Bodakdev family home" className="absolute inset-0 w-full h-full object-cover opacity-25" />
        <div className="relative z-10 max-w-7xl mx-auto px-page-x-mobile md:px-page-x py-3xl">
          <div className="max-w-2xl flex flex-col gap-md">
            <span className="inline-flex items-center px-md py-1 rounded-full bg-accent-subtle text-on-accent-subtle font-label text-label-sm self-start" data-design-text-token="label-sm">
              Independent Broker Introductions
            </span>
            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-primary text-balance" data-design-text-token="display-lg">
              Mortgage &amp; Financial Services Enquiry
            </h1>
            <p className="text-body-lg text-light-on-primary text-pretty" data-design-text-token="body-lg">
              Connect with experienced, FCA-authorised UK mortgage advisors for residential purchases, remortgaging, buy-to-let finance, and property protection in Ahmedabad.
            </p>
            <div className="pt-sm flex flex-wrap gap-md">
              <a href="#mortgage-enquiry-form" data-component-id="button-accent" data-component-type="button" data-component-variant="secondary" className="px-xl py-3 rounded bg-warm-gold text-on-accent font-label text-label-lg hover:bg-accent-subtle">
                <span data-design-text-token="label-lg">Start Your Enquiry</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Mortgage Services Introduction & Financial Services Info */}
      <section className="bg-light-surface border-b border-outline-variant py-2xl">
        <div className="max-w-7xl mx-auto px-page-x-mobile md:px-page-x flex flex-col gap-xl">
          <div className="max-w-2xl flex flex-col gap-xs">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy" data-design-text-token="headline-lg">
              Financial Services Information
            </h2>
            <p className="text-body-md text-secondary-text" data-design-text-token="body-md">
              Having your borrowing capacity confirmed early helps you move decisively when the right Bodakdev or Satellite property comes to market.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-lg items-stretch">
            <article className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
              <span className="w-10 h-10 rounded bg-light-primary text-warm-gold flex items-center justify-center"><span className="material-symbols-outlined" aria-hidden="true">home</span></span>
              <h3 className="font-headline text-headline-sm text-deep-navy" data-design-text-token="headline-sm">First-Time Buyers</h3>
              <p className="text-body-sm text-light-on-surface-subtle" data-design-text-token="body-sm">Guidance on Agreements in Principle, deposit options, and Stamp Duty relief.</p>
            </article>
            <article className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
              <span className="w-10 h-10 rounded bg-light-primary text-warm-gold flex items-center justify-center"><span className="material-symbols-outlined" aria-hidden="true">sync_alt</span></span>
              <h3 className="font-headline text-headline-sm text-deep-navy" data-design-text-token="headline-sm">Remortgaging</h3>
              <p className="text-body-sm text-light-on-surface-subtle" data-design-text-token="body-sm">Compare whole-of-market fixed and tracker rates when your current deal ends.</p>
            </article>
            <article className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
              <span className="w-10 h-10 rounded bg-light-primary text-warm-gold flex items-center justify-center"><span className="material-symbols-outlined" aria-hidden="true">apartment</span></span>
              <h3 className="font-headline text-headline-sm text-deep-navy" data-design-text-token="headline-sm">Buy-to-Let Finance</h3>
              <p className="text-body-sm text-light-on-surface-subtle" data-design-text-token="body-sm">Specialist landlord mortgage introductions for personal or limited-company portfolios.</p>
            </article>
            <article className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
              <span className="w-10 h-10 rounded bg-light-primary text-warm-gold flex items-center justify-center"><span className="material-symbols-outlined" aria-hidden="true">shield</span></span>
              <h3 className="font-headline text-headline-sm text-deep-navy" data-design-text-token="headline-sm">Home Protection</h3>
              <p className="text-body-sm text-light-on-surface-subtle" data-design-text-token="body-sm">Buildings, contents, and income protection arranged through qualified specialists.</p>
            </article>
          </div>

          {/* Regulatory Notice */}
          <div role="note" className="rounded-md border border-warm-gold bg-accent-subtle text-on-accent-subtle p-lg flex items-start gap-md">
            <span className="material-symbols-outlined text-title-lg shrink-0" aria-hidden="true">info</span>
            <p className="text-body-md" data-design-text-token="body-md">
              <strong>Important Regulatory Notice:</strong> Irlam Local Property Experience Ltd does not provide regulated financial or mortgage advice unless appropriately authorised. Enquiries submitted through this form may be referred to independent, FCA-authorised financial professionals.
            </p>
          </div>
        </div>
      </section>

      {/* Enquiry Process */}
      <section className="py-2xl border-b border-outline-variant">
        <div className="max-w-7xl mx-auto px-page-x-mobile md:px-page-x flex flex-col gap-xl">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-xs">
            <h2 className="font-headline text-headline-md text-deep-navy" data-design-text-token="headline-md">How the Enquiry Process Works</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-lg items-stretch">
            <div className="bg-light-surface border border-outline-variant rounded-md p-lg flex flex-col gap-xs h-full">
              <span className="w-10 h-10 rounded-full bg-primary-tint text-deep-navy flex items-center justify-center"><span className="material-symbols-outlined" aria-hidden="true">edit_document</span></span>
              <h3 className="font-title text-title-md text-deep-navy">Submit Your Enquiry</h3>
              <p className="text-body-sm text-secondary-text">Share your contact details, enquiry type, and optional target budget below.</p>
            </div>
            <div className="bg-light-surface border border-outline-variant rounded-md p-lg flex flex-col gap-xs h-full">
              <span className="w-10 h-10 rounded-full bg-primary-tint text-deep-navy flex items-center justify-center"><span className="material-symbols-outlined" aria-hidden="true">support_agent</span></span>
              <h3 className="font-title text-title-md text-deep-navy">Qualified Broker Referral</h3>
              <p className="text-body-sm text-secondary-text">We connect you with an independent, FCA-authorised financial professional.</p>
            </div>
            <div className="bg-light-surface border border-outline-variant rounded-md p-lg flex flex-col gap-xs h-full">
              <span className="w-10 h-10 rounded-full bg-primary-tint text-deep-navy flex items-center justify-center"><span className="material-symbols-outlined" aria-hidden="true">verified_user</span></span>
              <h3 className="font-title text-title-md text-deep-navy">Agreement in Principle</h3>
              <p className="text-body-sm text-secondary-text">Receive clear borrowing figures so you can view and offer with confidence.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry Form */}
      <section id="mortgage-enquiry-form" className="py-2xl border-b border-outline-variant">
        <div className="max-w-3xl mx-auto px-page-x-mobile md:px-page-x">
          <ServiceForm kind="Mortgage" id="mortgage-form" className="bg-light-surface border border-outline-variant rounded-md p-xl md:p-2xl shadow-sm flex flex-col gap-lg">
            <div className="flex flex-col gap-xs border-b border-outline-variant pb-md">
              <h2 className="font-headline text-headline-md text-deep-navy" data-design-text-token="headline-md">Submit a Mortgage Enquiry</h2>
              <p className="text-body-sm text-secondary-text" data-design-text-token="body-sm">No obligation • Confidential referral to qualified UK mortgage advisors.</p>
            </div>

            

            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Full Name *</span>
                <input name="name" defaultValue={user?.name || ''} id="mort-name" type="text" required placeholder="e.g. Arjun Iyer" className="rounded border border-outline px-md py-2.5 text-body-md" />
              </label>

              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Email Address *</span>
                <input name="email" defaultValue={user?.email || ''} id="mort-email" type="email" required placeholder="e.g. arjun@mail.co.in" className="rounded border border-outline px-md py-2.5 text-body-md" />
              </label>

              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Phone Number *</span>
                <input name="phone" defaultValue={user?.phone || ''} id="mort-phone" type="tel" required placeholder="e.g. +91 98765 43237" className="rounded border border-outline px-md py-2.5 text-body-md" />
              </label>

              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Enquiry Type</span>
                <select name="Finance type" className="rounded border border-outline px-md py-2.5 text-body-md">
                  <option>First-Time Buyer Mortgage</option>
                  <option>Home Mover Mortgage</option>
                  <option>Remortgage</option>
                  <option>Buy-to-Let Finance</option>
                  <option>Commercial Mortgage</option>
                  <option>Buildings &amp; Life Protection</option>
                </select>
              </label>

              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Property Budget (Optional)</span>
                <input name="Budget" type="text" placeholder="e.g. ₹3.25 Cr" className="rounded border border-outline px-md py-2.5 text-body-md" />
              </label>

              <div className="flex flex-col gap-xs justify-center">
                <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Preferred Contact Method</span>
                <div className="flex flex-wrap items-center gap-md pt-1">
                  <label className="inline-flex items-center gap-xs cursor-pointer"><input name="Contact" type="radio" value="Phone Call" defaultChecked className="text-deep-navy" /><span className="text-body-sm">Phone Call</span></label>
                  <label className="inline-flex items-center gap-xs cursor-pointer"><input name="Contact" type="radio" value="Email" className="text-deep-navy" readOnly /><span className="text-body-sm">Email</span></label>
                  <label className="inline-flex items-center gap-xs cursor-pointer"><input name="Contact" type="radio" value="WhatsApp" className="text-deep-navy" readOnly /><span className="text-body-sm">WhatsApp</span></label>
                </div>
              </div>

              <label className="flex flex-col gap-xs md:col-span-2">
                <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Additional Message</span>
                <textarea name="message" rows="3" placeholder="Share your deposit position, target move date, or questions..." className="rounded border border-outline px-md py-2.5 text-body-md"></textarea>
              </label>
            </div>

            <div className="flex justify-end pt-sm border-t border-outline-variant">
              <button type="submit" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="px-xl py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-muted-blue">
                <span data-design-text-token="label-lg">Submit Enquiry</span>
              </button>
            </div>
          </ServiceForm>

          
        </div>
      </section>

      {/* FAQs & Contact Info */}
      <section id="contact-info" className="bg-light-surface py-2xl">
        <div className="max-w-4xl mx-auto px-page-x-mobile md:px-page-x flex flex-col gap-xl">
          <div className="flex flex-col gap-sm">
            <h2 className="font-headline text-headline-md text-deep-navy text-center" data-design-text-token="headline-md">Mortgage Enquiry FAQs</h2>
            <details open className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg">
              <summary className="font-label text-label-lg text-deep-navy cursor-pointer">Does requesting an introduction affect my credit score?</summary>
              <p className="text-body-md text-secondary-text pt-sm">No. An initial consultation with a broker does not leave a hard credit footprint.</p>
            </details>
            <details className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg">
              <summary className="font-label text-label-lg text-deep-navy cursor-pointer">Is there a fee for submitting this enquiry?</summary>
              <p className="text-body-md text-secondary-text pt-sm">Submitting an enquiry through Irlam Local Property Experience is completely free; any broker fees are explained transparently upfront by the FCA-authorised advisor.</p>
            </details>
          </div>

          <div className="bg-light-primary text-light-on-primary rounded-md p-xl flex flex-col sm:flex-row items-center justify-between gap-md">
            <div>
              <h3 className="font-headline text-title-lg text-light-on-primary">Bodakdev Branch Contact</h3>
              <p className="text-body-sm text-primary-tint">428 C.G. Road, Bodakdev, 380054 • hello@irlamproperty.in</p>
            </div>
            <a href="tel:+917948904820" className="px-lg py-2.5 rounded bg-warm-gold text-on-accent font-label text-label-md tabular-nums">+91 79 4890 4820</a>
          </div>
        </div>
      </section>
    </main>

    <Footer />
  </div></div>

  



    </>
  );
}




