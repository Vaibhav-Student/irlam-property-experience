import { whatsappLink } from '../utils/whatsapp';
import useResource from '../services/useResource';
/**
 * Professional footer matching Stitch screen Customer Website — Home.
 */
function Footer() {
  const { data: site } = useResource('/content/settings');
  const chat = whatsappLink(site?.whatsappNumber);
  return (
    <footer id="footer" className="bg-deep-navy text-light-on-primary border-t border-muted-blue">
      <div className="max-w-7xl mx-auto px-page-x-mobile md:px-page-x py-2xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-xl">
        <div className="flex flex-col gap-md">
          <span className="font-headline text-headline-sm text-light-on-primary">
            {site?.agencyName || 'Irlam Local Property Experience'}
          </span>
          <p className="text-body-md text-primary-tint">
            Your trusted independent estate &amp; letting agency serving Bodakdev, Satellite, and
            surrounding Ahmedabad, Gujarat communities.
          </p>
        </div>

        <div className="flex flex-col gap-sm">
          <h3 className="font-label text-label-lg text-warm-gold">Quick Links</h3>
          <a href="/our-team">Our team</a><a href="/area-guides">Area guides</a>
          <a href="/local-area-information">Local Area Information</a>
          <a href="/listings">Property listings</a>
          {site?.openingHours && <p>{site.openingHours}</p>}
          {Object.entries(site?.socialLinks || {}).map(([name,url]) =>
            /^https?:\/\//i.test(url) && <a key={name} href={url}>{name}</a>)}
          <a href="/" className="text-body-md text-primary-tint hover:text-light-on-primary">
            Home
          </a>
          <a
            href="/about-us"
            className="text-body-md text-primary-tint hover:text-light-on-primary"
          >
            About Us
          </a>
          <a
            href="/area-guides"
            className="text-body-md text-primary-tint hover:text-light-on-primary"
          >
            Local Area Guides
          </a>
          <a
            href="/property-valuation-request"
            className="text-body-md text-primary-tint hover:text-light-on-primary"
          >
            Book a Valuation
          </a>
        </div>

        <div className="flex flex-col gap-sm">
          <h3 className="font-label text-label-lg text-warm-gold">Property Links</h3>
          <a
            href="/residential-properties-for-sale"
            className="text-body-md text-primary-tint hover:text-light-on-primary"
          >
            Residential For Sale
          </a>
          <a
            href="/residential-properties-to-rent"
            className="text-body-md text-primary-tint hover:text-light-on-primary"
          >
            Residential To Rent
          </a>
          <a
            href="/listings?mode=Commercial"
            className="text-body-md text-primary-tint hover:text-light-on-primary"
          >
            Commercial Sales &amp; Lettings
          </a>
          <a
            href="/landlord-services"
            className="text-body-md text-primary-tint hover:text-light-on-primary"
          >
            Landlord &amp; Tenant Services
          </a>
        </div>

        <div className="flex flex-col gap-sm">
          <h3 className="font-label text-label-lg text-warm-gold">Bodakdev Branch</h3>
          <p className="text-body-md text-primary-tint">
            {site?.branchAddress || '428 C.G. Road, Bodakdev, Ahmedabad 380054'}
          </p>
          <p className="text-body-md text-primary-tint tabular-nums">{site?.phone || '+91 79 4890 4820'}</p>
          <p className="text-body-md text-primary-tint">{site?.email || 'hello@irlamproperty.in'}</p>
          <a
            href={chat || "/contact-us"}
            className="inline-flex items-center gap-xs w-fit mt-xs px-md py-2 rounded bg-success-tint text-on-success-tint font-label text-label-md hover:bg-light-surface transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-body-lg" aria-hidden="true">
              chat
            </span>
            <span>{chat ? 'WhatsApp Branch' : 'Contact the agency'}</span>
          </a>
        </div>
      </div>

      <div className="border-t border-muted-blue/40">
        <div className="max-w-7xl mx-auto px-page-x-mobile md:px-page-x py-md flex flex-col sm:flex-row items-center justify-between gap-md text-body-sm text-primary-tint">
          <p>© 2026 Irlam Local Property Experience Ltd. All rights reserved.</p>
          <div className="flex items-center gap-lg">
            <a href="/privacy-policy" className="hover:text-light-on-primary">
              Privacy Policy
            </a>
            <a href="/terms-conditions" className="hover:text-light-on-primary">
              Terms &amp; Conditions
            </a>
            <a href="/cookie-consent-management" className="hover:text-light-on-primary">
              Cookie Settings
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

