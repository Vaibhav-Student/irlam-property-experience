import { useEffect } from 'react';
import './PrivacyPolicy.css';
import CustomerSidebar from '../../shared/components/CustomerSidebar';

/**
 * PrivacyPolicy — converted from Stitch screen `privacy_policy/code.html`.
 * UI/UX only: interactions are the original Stitch page scripts,
 * no backend API is called.
 */
export default function PrivacyPolicy() {
  useEffect(() => {
    document.title = "Privacy Policy — Irlam Local Property Experience";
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
          <h1 className="font-headline text-display-lg-mobile lg:text-display-lg text-light-on-primary" data-design-text-token="display-lg">Privacy Policy</h1>
          <p className="font-body text-body-md text-primary-tint tabular-nums" data-design-text-token="body-md">Last updated: 14 May 2026 • UK GDPR &amp; Data Protection Act 2018</p>
        </div>
      </section>

      {/* Document Body + Table of Contents */}
      <section className="py-2xl">
        <div className="max-w-7xl mx-auto px-page-x-mobile md:px-page-x grid grid-cols-1 lg:grid-cols-12 gap-xl items-start">

          {/* Table of Contents */}
          <aside className="lg:col-span-4 bg-light-surface border border-outline-variant rounded-md p-lg lg:sticky lg:top-24 flex flex-col gap-md">
            <h2 className="font-headline text-headline-sm text-deep-navy border-b border-outline-variant pb-sm" data-design-text-token="headline-sm">Table of Contents</h2>
            <nav aria-label="Privacy policy sections" className="flex flex-col gap-xs">
              <a href="#privacy-info" className="font-label text-label-md text-deep-navy hover:text-muted-blue py-1" data-design-text-token="label-md">1. Privacy Information</a>
              <a href="#data-collection" className="font-label text-label-md text-light-on-surface-subtle hover:text-deep-navy py-1" data-design-text-token="label-md">2. Data Collection Information</a>
              <a href="#data-usage" className="font-label text-label-md text-light-on-surface-subtle hover:text-deep-navy py-1" data-design-text-token="label-md">3. How We Use Your Data</a>
              <a href="#data-protection" className="font-label text-label-md text-light-on-surface-subtle hover:text-deep-navy py-1" data-design-text-token="label-md">4. Data Protection &amp; Storage</a>
              <a href="#customer-rights" className="font-label text-label-md text-light-on-surface-subtle hover:text-deep-navy py-1" data-design-text-token="label-md">5. Your UK GDPR Rights</a>
              <a href="#privacy-contact" className="font-label text-label-md text-light-on-surface-subtle hover:text-deep-navy py-1" data-design-text-token="label-md">6. Contact Information</a>
            </nav>
          </aside>

          {/* Policy Sections */}
          <div className="lg:col-span-8 bg-light-surface border border-outline-variant rounded-md p-lg lg:p-2xl flex flex-col gap-xl">

            <section id="privacy-info" className="flex flex-col gap-sm">
              <h2 className="font-headline text-headline-md text-deep-navy" data-design-text-token="headline-md">1. Privacy Information</h2>
              <p className="font-body text-body-md text-light-on-surface-subtle max-w-prose text-pretty" data-design-text-token="body-md">
                Irlam Local Property Experience Ltd (&#34;we&#34;, &#34;our&#34;, &#34;us&#34;) is committed to protecting and respecting your personal privacy. This policy explains how we collect, store, and process personal data when you use our website, book property viewings, request valuations, or create a customer account.
              </p>
            </section>

            <section id="data-collection" className="flex flex-col gap-sm pt-lg border-t border-outline-variant">
              <h2 className="font-headline text-headline-md text-deep-navy" data-design-text-token="headline-md">2. Data Collection Information</h2>
              <p className="font-body text-body-md text-light-on-surface-subtle max-w-prose text-pretty" data-design-text-token="body-md">
                We collect information you provide directly—such as your full name, email address, UK telephone number, residential address, saved property preferences, and enquiry messages—as well as technical session data required to keep your account secure.
              </p>
            </section>

            <section id="data-usage" className="flex flex-col gap-sm pt-lg border-t border-outline-variant">
              <h2 className="font-headline text-headline-md text-deep-navy" data-design-text-token="headline-md">3. How We Use Your Data</h2>
              <p className="font-body text-body-md text-light-on-surface-subtle max-w-prose text-pretty" data-design-text-token="body-md">
                Your personal information is used to arrange and confirm property viewings, deliver requested market valuations, respond to sales or lettings enquiries, and send Ahmedabad property alerts where you have opted in.
              </p>
            </section>

            <section id="data-protection" className="flex flex-col gap-sm pt-lg border-t border-outline-variant">
              <h2 className="font-headline text-headline-md text-deep-navy" data-design-text-token="headline-md">4. Data Protection &amp; Storage</h2>
              <p className="font-body text-body-md text-light-on-surface-subtle max-w-prose text-pretty" data-design-text-token="body-md">
                All customer records are encrypted in transit and at rest within UK/EEA-compliant infrastructure. Access is restricted to authorised Bodakdev branch staff and regulated partner professionals only when necessary to fulfil your request.
              </p>
            </section>

            <section id="customer-rights" className="flex flex-col gap-sm pt-lg border-t border-outline-variant">
              <h2 className="font-headline text-headline-md text-deep-navy" data-design-text-token="headline-md">5. Your UK GDPR Rights</h2>
              <p className="font-body text-body-md text-light-on-surface-subtle max-w-prose text-pretty" data-design-text-token="body-md">
                Under UK data protection law, you have the right to request access to your personal data, ask for inaccurate records to be corrected, request erasure where applicable, or withdraw marketing consent at any time via Account Settings.
              </p>
            </section>

            <section id="privacy-contact" className="flex flex-col gap-sm pt-lg border-t border-outline-variant">
              <h2 className="font-headline text-headline-md text-deep-navy" data-design-text-token="headline-md">6. Contact Information</h2>
              <p className="font-body text-body-md text-light-on-surface-subtle max-w-prose text-pretty" data-design-text-token="body-md">
                For any privacy questions or data requests, please contact our Data Protection Lead at <strong className="text-deep-navy font-label">privacy@irlamproperty.in</strong> or write to 428 C.G. Road, Bodakdev, Ahmedabad, 380054.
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






