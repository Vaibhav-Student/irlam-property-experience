import Navbar from '../../shared/components/Navbar';
import Footer from '../../shared/components/Footer';
import ServiceForm from './ServiceForm';
import { useAuth } from '../../shared/context/useAuth';
import { useEffect } from 'react';
import heroIrlamHome from '../../shared/assets/hero_irlam_home.jpg';
import './LandlordServices.css';
import CustomerSidebar from '../../shared/components/CustomerSidebar';

export default function LandlordServices() {
  const { user } = useAuth();
  useEffect(() => {
    document.title = "Landlord Services — Irlam Local Property Experience";
  }, []);

  return (
    <>

  <div className="customer-root min-h-[1024px] flex" data-stitch-vh="min-h-[1024px]===min-h-screen"><CustomerSidebar /><div className="customer-main flex-1 flex flex-col min-w-0">

    <Navbar />

    <main className="flex-1 bg-light-surface-subtle">
      {/* Hero */}
      <section className="relative bg-deep-navy overflow-hidden">
        <img src={heroIrlamHome} alt="Residential rental property in Bodakdev" className="absolute inset-0 w-full h-full object-cover opacity-35" />
        <div className="relative z-10 max-w-7xl mx-auto px-page-x-mobile md:px-page-x py-3xl">
          <div className="max-w-2xl flex flex-col gap-md">
            <span className="inline-flex items-center px-md py-1 rounded-full bg-accent-subtle text-on-accent-subtle font-label text-label-sm self-start" data-design-text-token="label-sm">For Ahmedabad Landlords</span>
            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-primary text-balance" data-design-text-token="display-lg">Landlord Services</h1>
            <p className="text-body-lg text-primary-tint text-pretty" data-design-text-token="body-lg">
              Protect your rental yield and stay compliant with UK letting legislation through our tailored tenant finding, rent collection, and full property management services.
            </p>
            <div className="pt-sm flex flex-wrap gap-md">
              <a href="#landlord-enquiry" data-component-id="button-accent" data-component-type="button" data-component-variant="secondary" className="px-xl py-3 rounded bg-warm-gold text-on-accent font-label text-label-lg hover:bg-accent-subtle">
                <span data-design-text-token="label-lg">Speak with Lettings Team</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Core Service Cards */}
      <section className="bg-light-surface border-b border-outline-variant py-2xl">
        <div className="max-w-7xl mx-auto px-page-x-mobile md:px-page-x flex flex-col gap-xl">
          <div className="max-w-2xl flex flex-col gap-xs">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy" data-design-text-token="headline-lg">Comprehensive Landlord Support</h2>
            <p className="text-body-md text-secondary-text" data-design-text-token="body-md">Everything required to market, let, and manage residential and commercial investments across Bodakdev and Satellite.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-lg items-stretch">
            <article className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
              <span className="w-10 h-10 rounded bg-light-primary text-warm-gold flex items-center justify-center"><span className="material-symbols-outlined" aria-hidden="true">person_search</span></span>
              <h3 className="font-headline text-headline-sm text-deep-navy" data-design-text-token="headline-sm">Tenant Finding</h3>
              <p className="text-body-md text-light-on-surface-subtle" data-design-text-token="body-md">Comprehensive credit, employment, Right to Rent, and previous landlord referencing before any tenancy agreement is signed.</p>
            </article>
            <article className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
              <span className="w-10 h-10 rounded bg-light-primary text-warm-gold flex items-center justify-center"><span className="material-symbols-outlined" aria-hidden="true">home_repair_service</span></span>
              <h3 className="font-headline text-headline-sm text-deep-navy" data-design-text-token="headline-sm">Property Management</h3>
              <p className="text-body-md text-light-on-surface-subtle" data-design-text-token="body-md">Routine mid-term inspections, vetted Ahmedabad tradespeople for repairs, and proactive renewal of Gas Safety and EICR certificates.</p>
            </article>
            <article className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
              <span className="w-10 h-10 rounded bg-light-primary text-warm-gold flex items-center justify-center"><span className="material-symbols-outlined" aria-hidden="true">campaign</span></span>
              <h3 className="font-headline text-headline-sm text-deep-navy" data-design-text-token="headline-sm">Rental Marketing</h3>
              <p className="text-body-md text-light-on-surface-subtle" data-design-text-token="body-md">Editorial photography, floor plans, and instant portal syndication to minimise void periods between tenancies.</p>
            </article>
            <article className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
              <span className="w-10 h-10 rounded bg-light-primary text-warm-gold flex items-center justify-center"><span className="material-symbols-outlined" aria-hidden="true">payments</span></span>
              <h3 className="font-headline text-headline-sm text-deep-navy" data-design-text-token="headline-sm">Rent Collection</h3>
              <p className="text-body-md text-light-on-surface-subtle" data-design-text-token="body-md">Automated monthly rent collection, itemised landlord statements, and prompt arrears follow-up protected by client money insurance.</p>
            </article>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-2xl border-b border-outline-variant">
        <div className="max-w-4xl mx-auto px-page-x-mobile md:px-page-x flex flex-col gap-lg">
          <h2 className="font-headline text-headline-md text-deep-navy text-center" data-design-text-token="headline-md">Landlord Service FAQs</h2>
          <div className="flex flex-col gap-sm">
            <details open className="bg-light-surface border border-outline-variant rounded-md p-lg">
              <summary className="font-label text-label-lg text-deep-navy cursor-pointer">How quickly do you transfer monthly rent?</summary>
              <p className="text-body-md text-secondary-text pt-sm" data-design-text-token="body-md">Cleared rent is remitted directly to your nominated UK bank account within two working days of receipt alongside a PDF statement.</p>
            </details>
            <details className="bg-light-surface border border-outline-variant rounded-md p-lg">
              <summary className="font-label text-label-lg text-deep-navy cursor-pointer">Can I switch an existing managed property to you?</summary>
              <p className="text-body-md text-secondary-text pt-sm" data-design-text-token="body-md">Yes. We handle the full handover from your previous agent, including deposit transfer and tenant notification, with zero disruption.</p>
            </details>
          </div>
        </div>
      </section>

      {/* Landlord Enquiry Form */}
      <section id="landlord-enquiry" className="py-2xl">
        <div className="max-w-3xl mx-auto px-page-x-mobile md:px-page-x">
          <ServiceForm kind="Landlord" className="bg-light-surface border border-outline-variant rounded-md p-xl shadow-sm flex flex-col gap-md">
            <h2 className="font-headline text-headline-md text-deep-navy" data-design-text-token="headline-md">Landlord Enquiry Form</h2>
            <p className="text-body-sm text-secondary-text" data-design-text-token="body-sm">Tell us about your rental property or portfolio in Bodakdev &amp; Satellite.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <label className="flex flex-col gap-xs"><span className="font-label text-label-md text-deep-navy">Full Name *</span><input name="name" defaultValue={user?.name || ''} type="text" required placeholder="Your full name" className="rounded border border-outline px-md py-2.5 text-body-md" /></label>
              <label className="flex flex-col gap-xs"><span className="font-label text-label-md text-deep-navy">Email Address *</span><input name="email" defaultValue={user?.email || ''} type="email" required placeholder="you@mail.co.in" className="rounded border border-outline px-md py-2.5 text-body-md" /></label>
              <label className="flex flex-col gap-xs"><span className="font-label text-label-md text-deep-navy">Phone Number *</span><input name="phone" defaultValue={user?.phone || ''} type="tel" required placeholder="+91 98765 43235" className="rounded border border-outline px-md py-2.5 text-body-md" /></label>
              <label className="flex flex-col gap-xs"><span className="font-label text-label-md text-deep-navy">Service Interest</span><select name="Service" className="rounded border border-outline px-md py-2.5 text-body-md"><option>Full Property Management</option><option>Tenant Find Only</option><option>Rent Collection</option></select></label>
              <label className="flex flex-col gap-xs md:col-span-2"><span className="font-label text-label-md text-deep-navy">Property Address &amp; Message</span><textarea name="message" rows="3" placeholder="Share your Ahmedabad property address and letting goals..." className="rounded border border-outline px-md py-2.5 text-body-md"></textarea></label>
            </div>
            <button type="submit" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="self-end px-xl py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-muted-blue">
              <span data-design-text-token="label-lg">Submit Landlord Enquiry</span>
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






