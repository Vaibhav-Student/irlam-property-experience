import { useEffect } from 'react';
import './TermsConditions.css';
import CustomerSidebar from '../../shared/components/CustomerSidebar';

/**
 * TermsConditions — converted from Stitch screen `terms_conditions/code.html`.
 * UI/UX only: interactions are the original Stitch page scripts,
 * no backend API is called.
 */
export default function TermsConditions() {
  useEffect(() => {
    document.title = "Terms &amp; Conditions — Irlam Local Property Experience";
  }, []);

  return (
    <>

  <div className="customer-root min-h-[1024px] flex" data-stitch-vh="min-h-[1024px]===min-h-screen"><CustomerSidebar /><div className="customer-main flex-1 flex flex-col min-w-0">

    {/* Global Sticky Header & Navigation */}
    <header className="sticky top-0 z-40 bg-light-surface border-b border-outline-variant shadow-sm">
      <div className="max-w-7xl mx-auto px-page-x-mobile md:px-page-x h-20 flex items-center justify-between gap-md">
        <a href="/" className="flex items-center gap-sm shrink-0">
          <span className="w-10 h-10 rounded bg-light-primary text-warm-gold flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">real_estate_agent</span>
          </span>
          <div className="flex flex-col">
            <span className="font-headline text-title-md text-deep-navy leading-tight" data-design-text-token="title-md">Irlam Local</span>
            <span className="font-label text-label-sm text-secondary-text uppercase tracking-wider" data-design-text-token="label-sm">Property Experience</span>
          </div>
        </a>
        <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-md">
          <a href="/" className="font-label text-label-md text-light-on-surface-subtle hover:text-deep-navy py-1" data-design-text-token="label-md">Home</a>
          <a href="/buyer-services" className="font-label text-label-md text-light-on-surface-subtle hover:text-deep-navy py-1" data-design-text-token="label-md">Buy</a>
          <a href="/residential-properties-to-rent" className="font-label text-label-md text-light-on-surface-subtle hover:text-deep-navy py-1" data-design-text-token="label-md">Rent</a>
          <a href="/commercial-properties-for-sale" className="font-label text-label-md text-light-on-surface-subtle hover:text-deep-navy py-1" data-design-text-token="label-md">Commercial</a>
          <a href="/sell-your-property" className="font-label text-label-md text-light-on-surface-subtle hover:text-deep-navy py-1" data-design-text-token="label-md">Sell</a>
          <a href="/let-your-property" className="font-label text-label-md text-light-on-surface-subtle hover:text-deep-navy py-1" data-design-text-token="label-md">Let</a>
          <a href="/irlam-area-guide" className="font-label text-label-md text-light-on-surface-subtle hover:text-deep-navy py-1" data-design-text-token="label-md">Area Guides</a>
          <a href="/contact-us" className="font-label text-label-md text-light-on-surface-subtle hover:text-deep-navy py-1" data-design-text-token="label-md">Contact Us</a>
        </nav>
        <div className="flex items-center gap-sm">
          <a href="/contact-us" data-component-id="button-secondary" data-component-type="button" data-component-variant="secondary" className="hidden sm:inline-flex items-center justify-center px-md py-2 rounded border border-deep-navy bg-light-surface text-deep-navy font-label text-label-md hover:bg-primary-tint">
            <span data-design-text-token="label-md">Contact Us</span>
          </a>
        </div>
      </div>
    </header>

    <main className="flex-1 bg-light-surface-subtle">

      {/* Document Header */}
      <section className="bg-deep-navy text-light-on-primary py-2xl">
        <div className="max-w-7xl mx-auto px-page-x-mobile md:px-page-x flex flex-col gap-sm">
          <span className="font-label text-label-sm text-warm-gold uppercase tracking-wider" data-design-text-token="label-sm">Legal &amp; Compliance</span>
          <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-primary" data-design-text-token="display-lg">Terms &amp; Conditions</h1>
          <p className="font-body text-body-md text-primary-tint tabular-nums" data-design-text-token="body-md">Last updated: 14 May 2026 • England &amp; Wales</p>
        </div>
      </section>

      {/* Document Body + Table of Contents */}
      <section className="py-2xl">
        <div className="max-w-7xl mx-auto px-page-x-mobile md:px-page-x grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">

          {/* Table of Contents */}
          <aside className="lg:col-span-4 bg-light-surface border border-outline-variant rounded-md p-lg lg:sticky lg:top-24 flex flex-col gap-md">
            <h2 className="font-headline text-headline-sm text-deep-navy border-b border-outline-variant pb-sm" data-design-text-token="headline-sm">Table of Contents</h2>
            <nav aria-label="Terms and conditions sections" className="flex flex-col gap-xs">
              <a href="#website-usage" className="font-label text-label-md text-deep-navy hover:text-muted-blue py-1" data-design-text-token="label-md">1. Website Usage Terms</a>
              <a href="#user-responsibilities" className="font-label text-label-md text-light-on-surface-subtle hover:text-deep-navy py-1" data-design-text-token="label-md">2. User Responsibilities</a>
              <a href="#listing-info" className="font-label text-label-md text-light-on-surface-subtle hover:text-deep-navy py-1" data-design-text-token="label-md">3. Property Listing Information</a>
              <a href="#liability" className="font-label text-label-md text-light-on-surface-subtle hover:text-deep-navy py-1" data-design-text-token="label-md">4. Intellectual Property &amp; Liability</a>
              <a href="#terms-contact" className="font-label text-label-md text-light-on-surface-subtle hover:text-deep-navy py-1" data-design-text-token="label-md">5. Contact Information</a>
            </nav>
          </aside>

          {/* Terms Sections */}
          <div className="lg:col-span-8 bg-light-surface border border-outline-variant rounded-md p-lg lg:p-2xl flex flex-col gap-xl">

            <section id="website-usage" className="flex flex-col gap-sm">
              <h2 className="font-headline text-headline-md text-deep-navy" data-design-text-token="headline-md">1. Website Usage Terms</h2>
              <p className="font-body text-body-md text-light-on-surface-subtle max-w-prose text-pretty" data-design-text-token="body-md">
                By accessing and using the Irlam Local Property Experience website and customer portal, you agree to be bound by these Terms and Conditions and all applicable laws of England and Wales.
              </p>
            </section>

            <section id="user-responsibilities" className="flex flex-col gap-sm pt-lg border-t border-outline-variant">
              <h2 className="font-headline text-headline-md text-deep-navy" data-design-text-token="headline-md">2. User Responsibilities</h2>
              <p className="font-body text-body-md text-light-on-surface-subtle max-w-prose text-pretty" data-design-text-token="body-md">
                You agree to provide accurate contact information when registering an account, booking viewings, or requesting valuations, and to keep your login credentials confidential. Automated scraping or unauthorised reproduction of listing data is prohibited.
              </p>
            </section>

            <section id="listing-info" className="flex flex-col gap-sm pt-lg border-t border-outline-variant">
              <h2 className="font-headline text-headline-md text-deep-navy" data-design-text-token="headline-md">3. Property Listing Information</h2>
              <p className="font-body text-body-md text-light-on-surface-subtle max-w-prose text-pretty" data-design-text-token="body-md">
                All property descriptions, floorplan measurements, tenure details, and council tax bands are prepared in good faith as a general guide only and do not constitute part of an offer or contract. Buyers and tenants should verify all particulars independently prior to exchange or tenancy signing.
              </p>
            </section>

            <section id="liability" className="flex flex-col gap-sm pt-lg border-t border-outline-variant">
              <h2 className="font-headline text-headline-md text-deep-navy" data-design-text-token="headline-md">4. Intellectual Property &amp; Liability</h2>
              <p className="font-body text-body-md text-light-on-surface-subtle max-w-prose text-pretty" data-design-text-token="body-md">
                All branding, photography, floorplans, and editorial area guides remain the intellectual property of Irlam Local Property Experience Ltd. Nothing in these terms excludes liability where it would be unlawful to do so under UK law.
              </p>
            </section>

            <section id="terms-contact" className="flex flex-col gap-sm pt-lg border-t border-outline-variant">
              <h2 className="font-headline text-headline-md text-deep-navy" data-design-text-token="headline-md">5. Contact Information</h2>
              <p className="font-body text-body-md text-light-on-surface-subtle max-w-prose text-pretty" data-design-text-token="body-md">
                Questions regarding these Terms &amp; Conditions may be sent to <strong className="text-deep-navy font-label">hello@irlamproperty.in</strong> or by post to 428 C.G. Road, Bodakdev, Ahmedabad, 380054.
              </p>
            </section>

          </div>
        </div>
      </section>

    </main>

    {/* Existing Website Footer */}
    <footer id="footer" className="bg-light-primary text-light-on-primary border-t border-outline-variant py-xl">
      <div className="max-w-7xl mx-auto px-page-x-mobile md:px-page-x flex flex-col sm:flex-row items-center justify-between gap-md text-body-sm text-primary-tint">
        <span>© 2026 Irlam Local Property Experience Ltd. • Regulated by RICS &amp; Propertymark</span>
        <span className="tabular-nums">+91 79 4890 4820</span>
      </div>
    </footer>

  </div></div>



    </>
  );
}






