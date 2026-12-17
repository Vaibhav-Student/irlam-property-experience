import { Link } from 'react-router-dom';
import CustomerPage from '../../shared/components/CustomerPage';
import useResource from '../../shared/services/useResource';
import { HERO_IMAGE } from './homeData';
import './AboutUs.css';

export default function AboutUs() {
  const { data: site, error, reload } = useResource('/content/settings');
  return (
    <CustomerPage title="About Us" showFooter>
      <div className="about-agency">
        {error && <p role="alert" className="cp-panel">Agency details are unavailable. <button onClick={reload}>Retry</button></p>}
        <section className="about-intro">
          <div>
            <h2>{site?.agencyName || 'Irlam Local Property Experience'}</h2>
            <p>{site?.aboutIntro || 'We help people buy, rent, sell and let homes and commercial spaces. Compare listings, arrange a viewing or ask our team what your property could be worth.'}</p>
            <div className="about-links">
              <Link to="/our-team">Meet our team</Link>
              <Link to="/contact-us">Contact us</Link>
            </div>
          </div>
          <img src={HERO_IMAGE.src} alt="" />
        </section>
        <div className="about-values">
          <section>
            <h2>Our mission</h2>
            <p>{site?.aboutMission || 'We help you weigh up price, space and location before you commit to a viewing. For owners, we explain the steps from valuation to listing.'}</p>
          </section>
          <section>
            <h2>Our vision</h2>
            <p>{site?.aboutVision || 'We want every buyer, tenant and owner to understand their options and know who to ask when a question comes up.'}</p>
          </section>
        </div>
        <section className="cp-panel">
          <h2>How we can help</h2>
          <div className="about-services">
            <Link to="/buyer-services">Buying a property</Link>
            <Link to="/tenant-services">Renting a home</Link>
            <Link to="/seller-services">Selling a property</Link>
            <Link to="/landlord-services">Letting a property</Link>
          </div>
        </section>
        {(site?.branchAddress || site?.openingHours || site?.phone || site?.email) && (
          <section className="cp-panel">
            <h2>Our branch</h2>
            <p>{site.branchAddress}</p>
            <p>{site.openingHours}</p>
            <div className="about-services">
              {site.phone && <a href={'tel:' + site.phone.replace(/[^+0-9]/g,'')}>{site.phone}</a>}
              {site.email && <a href={'mailto:' + site.email}>{site.email}</a>}
            </div>
          </section>
        )}
      </div>
    </CustomerPage>
  );
}
