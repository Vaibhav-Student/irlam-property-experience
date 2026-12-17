import Navbar from '../../shared/components/Navbar';
import Footer from '../../shared/components/Footer';
import ServiceForm from './ServiceForm';
import { useAuth } from '../../shared/context/useAuth';
import { useEffect } from 'react';
import heroIrlamHome from '../../shared/assets/hero_irlam_home.jpg';
import './TenantServices.css';
import CustomerSidebar from '../../shared/components/CustomerSidebar';

export default function TenantServices() {
  const { user } = useAuth();
  useEffect(() => {
    document.title = "Tenant Services — Irlam Local Property Experience";
  }, []);

  return (
    <>

  <div className="customer-root min-h-[1024px] flex" data-stitch-vh="min-h-[1024px]===min-h-screen"><CustomerSidebar /><div className="customer-main flex-1 flex flex-col min-w-0">

    <Navbar />

    <main className="flex-1 bg-light-surface-subtle">
      {/* Hero */}
      <section className="relative bg-deep-navy overflow-hidden">
        <img src={heroIrlamHome} alt="Bright modern rental living room in Bodakdev" className="absolute inset-0 w-full h-full object-cover opacity-25" />
        <div className="relative z-10 max-w-7xl mx-auto px-page-x-mobile md:px-page-x py-3xl">
          <div className="max-w-2xl flex flex-col gap-md">
            <span className="inline-flex items-center px-md py-1 rounded-full bg-accent-subtle text-on-accent-subtle font-label text-label-sm self-start" data-design-text-token="label-sm">For Renters in Ahmedabad</span>
            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-primary text-balance" data-design-text-token="display-lg">Tenant Services</h1>
            <p className="text-body-lg text-light-on-primary text-pretty" data-design-text-token="body-lg">
              Fair, transparent renting across Bodakdev and Satellite—from finding your ideal home and booking viewings to responsive maintenance support throughout your tenancy.
            </p>
            <div className="pt-sm flex flex-wrap gap-md">
              <a href="#tenant-enquiry" data-component-id="button-accent" data-component-type="button" data-component-variant="secondary" className="px-xl py-3 rounded bg-warm-gold text-on-accent font-label text-label-lg hover:bg-accent-subtle">
                <span data-design-text-token="label-lg">Register for Rental Alerts</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Service Cards */}
      <section className="bg-light-surface border-b border-outline-variant py-2xl">
        <div className="max-w-7xl mx-auto px-page-x-mobile md:px-page-x flex flex-col gap-xl">
          <div className="max-w-2xl flex flex-col gap-xs">
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-deep-navy" data-design-text-token="headline-lg">Supporting Your Move</h2>
            <p className="text-body-md text-secondary-text" data-design-text-token="body-md">Clear guidance at every stage of your rental journey in Ahmedabad, Gujarat.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-lg items-stretch">
            <article className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
              <span className="w-10 h-10 rounded bg-light-primary text-warm-gold flex items-center justify-center"><span className="material-symbols-outlined" aria-hidden="true">search</span></span>
              <h3 className="font-headline text-headline-sm text-deep-navy" data-design-text-token="headline-sm">Finding Rental Properties</h3>
              <p className="text-body-md text-light-on-surface-subtle" data-design-text-token="body-md">Register your budget, move-in date, and preferred Ahmedabad streets to receive priority alerts before listings reach major portals.</p>
            </article>
            <article className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
              <span className="w-10 h-10 rounded bg-light-primary text-warm-gold flex items-center justify-center"><span className="material-symbols-outlined" aria-hidden="true">event_available</span></span>
              <h3 className="font-headline text-headline-sm text-deep-navy" data-design-text-token="headline-sm">Viewing Appointments</h3>
              <p className="text-body-md text-light-on-surface-subtle" data-design-text-token="body-md">Flexible weekday and Saturday accompanied viewings with local negotiators who know the neighbourhood and transport links.</p>
            </article>
            <article className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
              <span className="w-10 h-10 rounded bg-light-primary text-warm-gold flex items-center justify-center"><span className="material-symbols-outlined" aria-hidden="true">assignment_turned_in</span></span>
              <h3 className="font-headline text-headline-sm text-deep-navy" data-design-text-token="headline-sm">Rental Application Information</h3>
              <p className="text-body-md text-light-on-surface-subtle" data-design-text-token="body-md">Straightforward digital referencing, Right to Rent verification, and zero hidden tenant administration fees under the Tenant Fees Act.</p>
            </article>
            <article className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
              <span className="w-10 h-10 rounded bg-light-primary text-warm-gold flex items-center justify-center"><span className="material-symbols-outlined" aria-hidden="true">support_agent</span></span>
              <h3 className="font-headline text-headline-sm text-deep-navy" data-design-text-token="headline-sm">Dedicated Tenant Support</h3>
              <p className="text-body-md text-light-on-surface-subtle" data-design-text-token="body-md">Direct repair reporting, 24-hour emergency contractor cover, and transparent DPS deposit protection throughout your stay.</p>
            </article>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-2xl border-b border-outline-variant">
        <div className="max-w-4xl mx-auto px-page-x-mobile md:px-page-x flex flex-col gap-lg">
          <h2 className="font-headline text-headline-md text-deep-navy text-center" data-design-text-token="headline-md">Tenant FAQs</h2>
          <div className="flex flex-col gap-sm">
            <details open className="bg-light-surface border border-outline-variant rounded-md p-lg">
              <summary className="font-label text-label-lg text-deep-navy cursor-pointer">How much is the holding deposit and security deposit?</summary>
              <p className="text-body-md text-secondary-text pt-sm" data-design-text-token="body-md">Holding deposits are capped at 1 week&#39;s rent, and security deposits are capped at 5 weeks&#39; rent, protected in a government-approved DPS scheme.</p>
            </details>
            <details className="bg-light-surface border border-outline-variant rounded-md p-lg">
              <summary className="font-label text-label-lg text-deep-navy cursor-pointer">What documents do I need to apply for a rental?</summary>
              <p className="text-body-md text-secondary-text pt-sm" data-design-text-token="body-md">Photo ID / Passport for Right to Rent checks, last 3 months&#39; payslips or employment contract, and current landlord contact details.</p>
            </details>
          </div>
        </div>
      </section>

      {/* Tenant Enquiry Form */}
      <section id="tenant-enquiry" className="py-2xl">
        <div className="max-w-3xl mx-auto px-page-x-mobile md:px-page-x">
          <ServiceForm kind="Tenant" className="bg-light-surface border border-outline-variant rounded-md p-xl shadow-sm flex flex-col gap-md">
            <h2 className="font-headline text-headline-md text-deep-navy" data-design-text-token="headline-md">Tenant Enquiry Form</h2>
            <p className="text-body-sm text-secondary-text" data-design-text-token="body-sm">Let us know what kind of rental home you are looking for in Bodakdev or Satellite.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-md">
              <label className="flex flex-col gap-xs"><span className="font-label text-label-md text-deep-navy">Full Name *</span><input name="name" defaultValue={user?.name || ''} type="text" required placeholder="Your full name" className="rounded border border-outline px-md py-2.5 text-body-md" /></label>
              <label className="flex flex-col gap-xs"><span className="font-label text-label-md text-deep-navy">Email Address *</span><input name="email" defaultValue={user?.email || ''} type="email" required placeholder="you@mail.co.in" className="rounded border border-outline px-md py-2.5 text-body-md" /></label>
              <label className="flex flex-col gap-xs"><span className="font-label text-label-md text-deep-navy">Phone Number *</span><input name="phone" defaultValue={user?.phone || ''} type="tel" required placeholder="+91 98765 43244" className="rounded border border-outline px-md py-2.5 text-body-md" /></label>
              <label className="flex flex-col gap-xs"><span className="font-label text-label-md text-deep-navy">Monthly Budget</span><select name="Budget" className="rounded border border-outline px-md py-2.5 text-body-md"><option>Up to ₹90,000/month</option><option>₹90,000 – ₹1.3 Lakh/month</option><option>₹1.3 Lakh+ pcm</option></select></label>
              <label className="flex flex-col gap-xs md:col-span-2"><span className="font-label text-label-md text-deep-navy">Preferred Move Date &amp; Requirements</span><textarea name="message" rows="3" placeholder="Bedrooms needed, parking, pets, or preferred street..." className="rounded border border-outline px-md py-2.5 text-body-md"></textarea></label>
            </div>
            <button type="submit" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="self-end px-xl py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-muted-blue">
              <span data-design-text-token="label-lg">Submit Tenant Enquiry</span>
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






