import useResource from '../../shared/services/useResource';
import Navbar from '../../shared/components/Navbar';
import Footer from '../../shared/components/Footer';
import ServiceForm from './ServiceForm';
import { useAuth } from '../../shared/context/useAuth';
import { useEffect } from 'react';
import PropertyMap from '../../shared/components/PropertyMap';
import { whatsappLink } from '../../shared/utils/whatsapp';
import heroIrlamHome from '../../shared/assets/hero_irlam_home.jpg';
import './ContactUs.css';
import CustomerSidebar from '../../shared/components/CustomerSidebar';

export default function ContactUs() {
  const { data: site } = useResource('/content/settings');
  const chat = whatsappLink(site?.whatsappNumber);
  const address = site?.branchAddress?.trim() || '428 C.G. Road, Bodakdev, Ahmedabad, 380054';
  const phone = site?.phone || '+91 79 4890 4820';
  const email = site?.email || 'hello@irlamproperty.in';
  const { user } = useAuth();
  useEffect(() => {
    document.title = "Contact Us — Irlam Local Property Experience";
  }, []);

  return (
    <>

  <div className="customer-root min-h-[1024px] flex" data-stitch-vh="min-h-[1024px]===min-h-screen"><CustomerSidebar /><div className="customer-main flex-1 flex flex-col min-w-0">

    {/* Global Sticky Header & Navigation */}
    <Navbar />

    <main className="flex-1 bg-light-surface-subtle">

      {/* Hero Section */}
      <section className="relative bg-deep-navy overflow-hidden">
        <img src={heroIrlamHome} alt="Residential property in Bodakdev, Ahmedabad, Gujarat" className="absolute inset-0 w-full h-full object-cover opacity-25" />
        <div className="relative z-10 max-w-7xl mx-auto px-page-x-mobile md:px-page-x py-3xl">
          <div className="max-w-2xl flex flex-col gap-md">
            <span className="inline-flex items-center px-md py-1 rounded-full bg-accent-subtle text-on-accent-subtle font-label text-label-sm self-start" data-design-text-token="label-sm">
              Bodakdev &amp; Satellite Branch
            </span>
            <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-primary text-balance" data-design-text-token="display-lg">
              Get in Touch
            </h1>
            <p className="text-body-lg text-light-on-primary text-pretty" data-design-text-token="body-lg">
              Whether you are buying, selling, letting, or looking for local advice across Ahmedabad, our C.G. Road team is here to help.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information Cards */}
      <section className="bg-light-surface border-b border-outline-variant py-2xl">
        <div className="max-w-7xl mx-auto px-page-x-mobile md:px-page-x grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg items-stretch">
          <article className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
            <span className="w-10 h-10 rounded bg-light-primary text-warm-gold flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined" aria-hidden="true">location_on</span>
            </span>
            <h2 className="font-headline text-headline-sm text-deep-navy" data-design-text-token="headline-sm">Office Address</h2>
            <p className="text-body-md text-light-on-surface-subtle" data-design-text-token="body-md">{address}</p>
          </article>

          <article className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
            <span className="w-10 h-10 rounded bg-light-primary text-warm-gold flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined" aria-hidden="true">call</span>
            </span>
            <h2 className="font-headline text-headline-sm text-deep-navy" data-design-text-token="headline-sm">Phone Number</h2>
            <a href={'tel:'+phone.replace(/\s/g,'')} className="text-body-md font-label text-deep-navy underline tabular-nums" data-design-text-token="body-md">{phone}</a>
            <p className="text-body-sm text-secondary-text" data-design-text-token="body-sm">Sales, Lettings &amp; Commercial</p>
          </article>

          <article className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
            <span className="w-10 h-10 rounded bg-light-primary text-warm-gold flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined" aria-hidden="true">mail</span>
            </span>
            <h2 className="font-headline text-headline-sm text-deep-navy" data-design-text-token="headline-sm">Email Address</h2>
            <a href={'mailto:'+email} className="text-body-md font-label text-deep-navy underline break-all" data-design-text-token="body-md">{email}</a>
            <p className="text-body-sm text-secondary-text" data-design-text-token="body-sm">Typical reply within 2 business hours</p>
          </article>

          <article className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg flex flex-col gap-sm h-full">
            <span className="w-10 h-10 rounded bg-light-primary text-warm-gold flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined" aria-hidden="true">schedule</span>
            </span>
            <h2 className="font-headline text-headline-sm text-deep-navy" data-design-text-token="headline-sm">Opening Hours</h2>
            <p className="text-body-sm text-light-on-surface-subtle tabular-nums" data-design-text-token="body-sm">{site?.openingHours || 'Mon–Fri 09:00–18:00 · Sat 09:30–16:00 · Sun closed'}</p>
          </article>
        </div>
      </section>

      {/* Main Split: Contact Form + Map & WhatsApp */}
      <section className="py-2xl">
        <div className="max-w-7xl mx-auto px-page-x-mobile md:px-page-x grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">

          {/* Left: Contact Enquiry Form */}
          <div className="lg:col-span-7 bg-light-surface border border-outline-variant rounded-md p-lg lg:p-xl flex flex-col gap-lg">
            <div className="flex flex-col gap-xs">
              <h2 className="font-headline text-headline-md text-deep-navy" data-design-text-token="headline-md">Send Us a Message</h2>
              <p className="text-body-md text-secondary-text" data-design-text-token="body-md">Complete the form below and one of our local Bodakdev property specialists will respond promptly.</p>
            </div>

            

            

            <ServiceForm kind="General" id="contact-form" className="flex flex-col gap-md">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                <label className="flex flex-col gap-xs">
                  <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Full name</span>
                  <input name="name" defaultValue={user?.name || ''} required id="c-name" type="text" placeholder="e.g. Priya Sharma" className="w-full rounded border border-outline bg-light-surface px-md py-2.5 text-body-md text-light-on-surface placeholder:text-secondary-text focus:border-deep-navy focus:ring-2 focus:ring-warm-gold focus:outline-none" />
                </label>
                <label className="flex flex-col gap-xs">
                  <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Email address</span>
                  <input name="email" defaultValue={user?.email || ''} required id="c-email" type="email" placeholder="e.g. priya@mail.co.in" className="w-full rounded border border-outline bg-light-surface px-md py-2.5 text-body-md text-light-on-surface placeholder:text-secondary-text focus:border-deep-navy focus:ring-2 focus:ring-warm-gold focus:outline-none" />
                </label>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-md">
                <label className="flex flex-col gap-xs">
                  <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Phone number</span>
                  <input name="phone" defaultValue={user?.phone || ''} id="c-phone" type="tel" placeholder="e.g. +91 98765 43210" className="w-full rounded border border-outline bg-light-surface px-md py-2.5 text-body-md text-light-on-surface tabular-nums placeholder:text-secondary-text focus:border-deep-navy focus:ring-2 focus:ring-warm-gold focus:outline-none" />
                </label>
                <label className="flex flex-col gap-xs">
                  <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Enquiry type</span>
                  <select name="topic" id="c-type" className="w-full rounded border border-outline bg-light-surface px-md py-2.5 text-body-md text-light-on-surface focus:border-deep-navy focus:ring-2 focus:ring-warm-gold focus:outline-none">
                    <option value="General Enquiry">General Enquiry</option>
                    <option value="Property Viewing">Property Viewing</option>
                    <option value="Free Valuation">Free Valuation</option>
                    <option value="Lettings &amp; Management">Lettings &amp; Management</option>
                    <option value="Mortgage Referral">Mortgage Referral</option>
                  </select>
                </label>
              </div>

              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Subject</span>
                <input name="subject" id="c-subject" type="text" placeholder="e.g. Question about 42 C.G. Road, Bodakdev" className="w-full rounded border border-outline bg-light-surface px-md py-2.5 text-body-md text-light-on-surface placeholder:text-secondary-text focus:border-deep-navy focus:ring-2 focus:ring-warm-gold focus:outline-none" />
              </label>

              <label className="flex flex-col gap-xs">
                <span className="font-label text-label-md text-deep-navy" data-design-text-token="label-md">Message</span>
                <textarea name="message" required id="c-message" rows="4" placeholder="Tell us how our Bodakdev team can help..." className="w-full rounded border border-outline bg-light-surface px-md py-2.5 text-body-md text-light-on-surface placeholder:text-secondary-text focus:border-deep-navy focus:ring-2 focus:ring-warm-gold focus:outline-none"></textarea>
              </label>

              <button type="submit" data-component-id="button-primary" data-component-type="button" data-component-variant="primary" className="w-full sm:w-auto self-start inline-flex items-center justify-center gap-sm px-xl py-3 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-muted-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-gold transition-colors duration-state-change">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">send</span>
                <span data-design-text-token="label-lg">Submit Message</span>
              </button>
            </ServiceForm>
          </div>

          {/* Right: Map & WhatsApp Contact */}
          <div className="lg:col-span-5 flex flex-col gap-lg">

            {/* Google Maps Location Card */}
            <article className="bg-light-surface border border-outline-variant rounded-md overflow-hidden flex flex-col">
              <div className="p-lg">
                <h3 className="font-headline text-headline-sm">Visit our office</h3>
                <p>{address}</p>
                <PropertyMap title={site?.agencyName || 'Agency office'} address={{ street: address }} />
              </div>
            </article>

            {chat && (
            <article className="bg-deep-navy text-light-on-primary rounded-md p-lg flex flex-col gap-md">
              <div className="flex items-start gap-md">
                <span className="w-10 h-10 rounded bg-warm-gold text-on-accent flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">chat</span>
                </span>
                <div className="flex flex-col gap-xs">
                  <h3 className="font-headline text-headline-sm text-light-on-primary" data-design-text-token="headline-sm">Message Us on WhatsApp</h3>
                  <p className="text-body-sm text-primary-tint" data-design-text-token="body-sm">Need a quick answer about a viewing slot or property availability? Chat directly with our branch desk.</p>
                </div>
              </div>
              <a href={chat} target="_blank" rel="noopener noreferrer" className="w-full inline-flex items-center justify-center gap-sm px-lg py-3 rounded bg-warm-gold text-on-accent font-label text-label-lg hover:bg-accent-subtle transition-colors duration-state-change">
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">forum</span>
                <span data-design-text-token="label-lg">Chat on WhatsApp</span>
              </a>
            </article>)}

          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="bg-light-surface border-t border-outline-variant py-2xl">
        <div className="max-w-4xl mx-auto px-page-x-mobile md:px-page-x flex flex-col gap-lg">
          <h2 className="font-headline text-headline-md text-deep-navy text-center" data-design-text-token="headline-md">Frequently Asked Questions</h2>

          <details open className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg">
            <summary className="font-label text-label-lg text-deep-navy cursor-pointer" data-design-text-token="label-lg">Do I need an appointment to visit the C.G. Road office?</summary>
            <p className="text-body-md text-secondary-text pt-sm" data-design-text-token="body-md">Walk-ins are welcome Monday to Saturday during opening hours, though booking ahead ensures a dedicated sales or lettings specialist is available for you.</p>
          </details>

          <details className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg">
            <summary className="font-label text-label-lg text-deep-navy cursor-pointer" data-design-text-token="label-lg">Which areas do you cover?</summary>
            <p className="text-body-md text-secondary-text pt-sm" data-design-text-token="body-md">We specialise in Bodakdev, Satellite, Higher Bodakdev, Chandkheda, Thaltej, and surrounding Ahmedabad and Ahmedabad, Gujarat postcodes.</p>
          </details>

          <details className="bg-light-surface-subtle border border-outline-variant rounded-md p-lg">
            <summary className="font-label text-label-lg text-deep-navy cursor-pointer" data-design-text-token="label-lg">How quickly will someone reply to my online enquiry?</summary>
            <p className="text-body-md text-secondary-text pt-sm" data-design-text-token="body-md">We aim to respond to all contact form and WhatsApp enquiries within 2 business hours during branch opening times.</p>
          </details>
        </div>
      </section>

    </main>

    {/* Existing Website Footer */}
    <Footer />

  </div></div>

  



    </>
  );
}






