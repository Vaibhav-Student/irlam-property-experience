import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../shared/context/useAuth';

/**
 * Global sticky header & navigation matching Stitch screen Customer Website — Home.
 */
function Navbar({ savedCount = 0 }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    setProfileMenuOpen(false);
    setMobileMenuOpen(false);
    logout();
    navigate('/login');
  };
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const profileRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileMenuOpen(false);
      }
    };
    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setProfileMenuOpen(false);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-light-surface border-b border-outline-variant shadow-sm">
      <div className="max-w-7xl mx-auto px-page-x-mobile md:px-page-x h-20 flex items-center justify-between gap-md">
        {/* Brand Logo */}
        <a
          href="/"
          className="flex items-center gap-sm shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-gold rounded"
        >
          <span className="w-10 h-10 rounded bg-light-primary text-warm-gold flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              real_estate_agent
            </span>
          </span>
          <div className="flex flex-col">
            <span className="font-headline text-title-md text-deep-navy leading-tight">
              Irlam Local
            </span>
            <span className="font-label text-label-sm text-secondary-text uppercase tracking-wider">
              Property Experience
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-md">
          <a
            href="/"
            className="font-label text-label-md text-deep-navy border-b-2 border-warm-gold py-1"
          >
            Home
          </a>

          <div className="relative group">
            <button
              type="button"
              className="inline-flex items-center gap-xs font-label text-label-md text-light-on-surface-subtle hover:text-deep-navy py-1 transition-colors duration-state-change"
              aria-expanded="false"
            >
              <span>Buy</span>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                expand_more
              </span>
            </button>
            <div className="hidden group-hover:block group-focus-within:block absolute left-0 top-full pt-sm w-56 z-30">
              <div className="bg-light-surface border border-outline-variant rounded-md shadow-md py-sm">
                <a
                  href="/residential-properties-for-sale"
                  className="block px-md py-sm text-body-md text-light-on-surface hover:bg-light-surface-subtle"
                >
                  Residential For Sale
                </a>
                <a
                  href="/listings?sort=newest"
                  className="block px-md py-sm text-body-md text-light-on-surface hover:bg-light-surface-subtle"
                >
                  Newest listings
                </a>
                <a
                  href="/buyer-services"
                  className="block px-md py-sm text-body-md text-light-on-surface hover:bg-light-surface-subtle"
                >
                  Buyer Services
                </a>
              </div>
            </div>
          </div>

          <div className="relative group">
            <button
              type="button"
              className="inline-flex items-center gap-xs font-label text-label-md text-light-on-surface-subtle hover:text-deep-navy py-1 transition-colors duration-state-change"
              aria-expanded="false"
            >
              <span>Rent</span>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                expand_more
              </span>
            </button>
            <div className="hidden group-hover:block group-focus-within:block absolute left-0 top-full pt-sm w-56 z-30">
              <div className="bg-light-surface border border-outline-variant rounded-md shadow-md py-sm">
                <a
                  href="/residential-properties-to-rent"
                  className="block px-md py-sm text-body-md text-light-on-surface hover:bg-light-surface-subtle"
                >
                  Residential To Let
                </a>
                <a
                  href="/tenant-services"
                  className="block px-md py-sm text-body-md text-light-on-surface hover:bg-light-surface-subtle"
                >
                  Tenant Services
                </a>
              </div>
            </div>
          </div>

          <div className="relative group">
            <button
              type="button"
              className="inline-flex items-center gap-xs font-label text-label-md text-light-on-surface-subtle hover:text-deep-navy py-1 transition-colors duration-state-change"
              aria-expanded="false"
            >
              <span>Commercial</span>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                expand_more
              </span>
            </button>
            <div className="hidden group-hover:block group-focus-within:block absolute left-0 top-full pt-sm w-56 z-30">
              <div className="bg-light-surface border border-outline-variant rounded-md shadow-md py-sm">
                <a
                  href="/commercial-properties-for-sale"
                  className="block px-md py-sm text-body-md text-light-on-surface hover:bg-light-surface-subtle"
                >
                  Commercial For Sale
                </a>
                <a
                  href="/commercial-properties-to-rent"
                  className="block px-md py-sm text-body-md text-light-on-surface hover:bg-light-surface-subtle"
                >
                  Commercial To Rent
                </a>
              </div>
            </div>
          </div>

          <a
            href="/sell-your-property"
            className="font-label text-label-md text-light-on-surface-subtle hover:text-deep-navy py-1 transition-colors duration-state-change"
          >
            Sell
          </a>
          <a
            href="/let-your-property"
            className="font-label text-label-md text-light-on-surface-subtle hover:text-deep-navy py-1 transition-colors duration-state-change"
          >
            Let
          </a>

          <div className="relative group">
            <button
              type="button"
              className="inline-flex items-center gap-xs font-label text-label-md text-light-on-surface-subtle hover:text-deep-navy py-1 transition-colors duration-state-change"
              aria-expanded="false"
            >
              <span>Area Guides</span>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                expand_more
              </span>
            </button>
            <div className="hidden group-hover:block group-focus-within:block absolute left-0 top-full pt-sm w-52 z-30">
              <div className="bg-light-surface border border-outline-variant rounded-md shadow-md py-sm">
                <a
                  href="/local-area-information" className="block px-md py-sm text-body-md text-light-on-surface hover:bg-light-surface-subtle">Local Area Information</a>
                  <a href="/irlam-area-guide"
                  className="block px-md py-sm text-body-md text-light-on-surface hover:bg-light-surface-subtle"
                >
                  Irlam Guide
                </a>
                <a
                  href="/cadishead-area-guide"
                  className="block px-md py-sm text-body-md text-light-on-surface hover:bg-light-surface-subtle"
                >
                  Cadishead Guide
                </a>
                <a
                  href="/nearby-locations"
                  className="block px-md py-sm text-body-md text-light-on-surface hover:bg-light-surface-subtle"
                >
                  Nearby Locations
                </a>
              </div>
            </div>
          </div>

          <a
            href="/about-us"
            className="font-label text-label-md text-light-on-surface-subtle hover:text-deep-navy py-1 transition-colors duration-state-change"
          >
            About Us
          </a>
          <a
            href="/contact-us"
            className="font-label text-label-md text-light-on-surface-subtle hover:text-deep-navy py-1 transition-colors duration-state-change"
          >
            Contact Us
          </a>
        </nav>

        {/* Auth & Profile Actions */}
        <div className="flex items-center gap-sm">
          {!user && (
            <Link
              to="/login"
              className="hidden sm:inline-flex items-center justify-center px-md py-2 rounded border border-deep-navy bg-light-surface text-deep-navy font-label text-label-md hover:bg-primary-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-gold transition-colors duration-state-change"
            >
              <span>Login / Register</span>
            </Link>
          )}

          {user && (
            <>
          {/* User Profile Menu (signed in) */}
          <div className="relative" ref={profileRef}>
            <button
              id="profile-menu-btn"
              type="button"
              aria-haspopup="true"
              aria-expanded={profileMenuOpen}
              aria-label="Open customer profile menu"
              onClick={() => setProfileMenuOpen((prev) => !prev)}
              className="inline-flex items-center gap-xs px-sm py-2 rounded-full border border-outline-variant bg-light-surface-subtle text-deep-navy hover:border-warm-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-gold transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                account_circle
              </span>
              <span className="hidden lg:inline font-label text-label-md">
                {user.name.split(' ')[0]}
              </span>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                expand_more
              </span>
            </button>
            {profileMenuOpen && (
              <div
                id="profile-dropdown"
                className="absolute right-0 mt-sm w-52 bg-light-surface border border-outline-variant rounded-md shadow-md py-sm z-40"
              >
                {user.role === 'admin' && (
                  <Link
                    to="/agency-admin-dashboard"
                    onClick={() => setProfileMenuOpen(false)}
                    className="block px-md py-sm text-body-md text-deep-navy font-label hover:bg-light-surface-subtle"
                  >
                    Admin Dashboard
                  </Link>
                )}
                {user.role !== 'admin' && (
                  <>
                    <Link
                      to="/customer-dashboard"
                      onClick={() => setProfileMenuOpen(false)}
                      className="block px-md py-sm text-body-md text-light-on-surface hover:bg-light-surface-subtle"
                    >
                      Customer Dashboard
                    </Link>
                    <Link
                      to="/my-saved-properties"
                      onClick={() => setProfileMenuOpen(false)}
                      className="block px-md py-sm text-body-md text-light-on-surface hover:bg-light-surface-subtle"
                    >
                      Saved Properties (<span id="saved-count-menu">{user.savedProperties?.length ?? savedCount}</span>)
                    </Link>
                    <Link
                      to="/viewing-request-tracking"
                      onClick={() => setProfileMenuOpen(false)}
                      className="block px-md py-sm text-body-md text-light-on-surface hover:bg-light-surface-subtle"
                    >
                      Viewing Requests
                    </Link>
                  </>
                )}
                <button
                  type="button"
                  onClick={handleLogout}
                  className="block w-full text-left px-md py-sm text-body-md text-status-error hover:bg-light-surface-subtle font-label"
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>
            </>
          )}

          {/* Mobile Hamburger */}
          <button
            id="mobile-menu-btn"
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded border border-outline-variant text-deep-navy hover:bg-light-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-gold"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              menu
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu-drawer"
          className="xl:hidden border-t border-outline-variant bg-light-surface px-page-x-mobile py-md"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-sm">
            {user ? (
              <>
                <span className="py-sm font-label text-label-lg text-deep-navy pl-sm">
                  Signed in as {user.name}
                </span>
                {user.role === 'admin' ? (
                  <Link
                    to="/agency-admin-dashboard"
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-sm font-label text-label-lg text-deep-navy pl-sm"
                  >
                    Admin Dashboard
                  </Link>
                ) : (
                  <>
                    <Link
                      to="/customer-dashboard"
                      onClick={() => setMobileMenuOpen(false)}
                      className="py-sm font-label text-label-lg text-light-on-surface-subtle pl-sm"
                    >
                      Customer Dashboard
                    </Link>
                    <Link
                      to="/my-saved-properties"
                      onClick={() => setMobileMenuOpen(false)}
                      className="py-sm font-label text-label-lg text-light-on-surface-subtle pl-sm"
                    >
                      Saved Properties
                    </Link>
                  </>
                )}
                <button
                  type="button"
                  onClick={handleLogout}
                  className="py-sm text-left font-label text-label-lg text-status-error pl-sm"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="py-sm font-label text-label-lg text-deep-navy border-l-2 border-warm-gold pl-sm"
              >
                Login / Register
              </Link>
            )}
            <a
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="py-sm font-label text-label-lg text-deep-navy border-l-2 border-warm-gold pl-sm"
            >
              Home
            </a>
            <a
              href="/listings"
              onClick={() => setMobileMenuOpen(false)}
              className="py-sm font-label text-label-lg text-light-on-surface-subtle pl-sm"
            >
              Buy &amp; Rent
            </a>
            <a
              href="/listings?mode=Commercial"
              onClick={() => setMobileMenuOpen(false)}
              className="py-sm font-label text-label-lg text-light-on-surface-subtle pl-sm"
            >
              Commercial
            </a>
            <a
              href="/property-valuation-request"
              onClick={() => setMobileMenuOpen(false)}
              className="py-sm font-label text-label-lg text-light-on-surface-subtle pl-sm"
            >
              Request valuation
            </a>
            <a
              href="/local-area-information" onClick={() => setMobileMenuOpen(false)}>Local Area Information</a>
            <a href="/area-guides"
              onClick={() => setMobileMenuOpen(false)}
              className="py-sm font-label text-label-lg text-light-on-surface-subtle pl-sm"
            >
              Area Guides
            </a>
            <a
              href="/about-us"
              onClick={() => setMobileMenuOpen(false)}
              className="py-sm font-label text-label-lg text-light-on-surface-subtle pl-sm"
            >
              About Us
            </a>
            <a
              href="/contact-us"
              onClick={() => setMobileMenuOpen(false)}
              className="py-sm font-label text-label-lg text-light-on-surface-subtle pl-sm"
            >
              Contact Us
            </a>
            <Link to="/sell-your-property">Sell</Link>
            <Link to="/let-your-property">Let</Link>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Navbar;




