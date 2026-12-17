import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Auth.css';

/**
 * Split-screen auth shell shared by the Customer Login / Registration /
 * OTP / Forgot Password / Reset Password screens.
 * Converted from the Stitch designs in stitch_irlam_property_platform_ui_ux/.
 * Styles live in s../../shared/styles/Auth.css (+ each page's own CSS file).
 */
function AuthLayout({
  title,
  image,
  imageAlt,
  badgeIcon,
  badgeText,
  heading,
  description,
  panelExtra,
  backTo = '/',
  backLabel = 'Back to Website',
  mobileLink = { to: '/', label: 'Home' },
  topRight,
  contentClassName = '',
  children,
}) {
  useEffect(() => {
    const previous = document.title;
    document.title = title;
    return () => {
      document.title = previous;
    };
  }, [title]);

  return (
    <div className="auth-shell">
      {/* LEFT: Split-Screen Editorial Property Panel (Desktop) */}
      <aside className="auth-panel">
        <img src={image} alt={imageAlt} className="auth-panel__img" />

        <div className="auth-panel__top">
          <Link to="/" className="auth-brand">
            <span className="auth-brand__icon">
              <span className="material-symbols-outlined" aria-hidden="true">
                home_work
              </span>
            </span>
            <span className="auth-brand__text">
              <span className="auth-brand__name">Irlam Local</span>
              <span className="auth-brand__sub">Property Experience</span>
            </span>
          </Link>
          <Link to={backTo} className="auth-back-link">
            <span className="material-symbols-outlined" aria-hidden="true">
              arrow_back
            </span>
            <span>{backLabel}</span>
          </Link>
        </div>

        <div className="auth-panel__content">
          <span className="auth-badge">
            <span className="material-symbols-outlined" aria-hidden="true">
              {badgeIcon}
            </span>
            <span>{badgeText}</span>
          </span>
          <h2 className="auth-panel__heading">{heading}</h2>
          <p className="auth-panel__text">{description}</p>
          {panelExtra}
        </div>
      </aside>

      {/* RIGHT: Form Panel */}
      <main className="auth-main">
        {/* Mobile Brand Bar */}
        <header className="auth-mobile-header">
          <Link to="/" className="auth-brand">
            <span className="auth-brand__icon auth-brand__icon--mobile">
              <span className="material-symbols-outlined" aria-hidden="true">
                home_work
              </span>
            </span>
            <span className="auth-brand__name auth-brand__name--mobile">Irlam Local</span>
          </Link>
          <Link to={mobileLink.to} className="auth-mobile-link">
            {mobileLink.label}
          </Link>
        </header>

        {/* Desktop Top Helper Link */}
        {topRight}

        {/* Form content */}
        <div className={`auth-content ${contentClassName}`}>{children}</div>

        {/* Compact Auth Footer */}
        <footer className="auth-footer">
          <span>© 2026 Irlam Local Property Experience</span>
          <span>Ahmedabad Branch: +91 79 4890 4420</span>
        </footer>
      </main>
    </div>
  );
}

export default AuthLayout;


