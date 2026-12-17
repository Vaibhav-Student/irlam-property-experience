import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from './AuthLayout';
import {
  AuthBanner,
  AuthPasswordField,
  AuthSubmitButton,
  AuthTextField,
} from './AuthFields';
import api, { apiErrorMessage } from '../../shared/services/api';
import detachedImage from '../../shared/assets/prop_detached_cadishead.jpg';
import './CustomerRegistration.css';

/**
 * Customer Registration — Stitch `customer_registration/code.html`, wired to
 * POST /api/auth/register. On success the user is routed to the OTP page
 * to verify their account. Page styles: s../../shared/styles/CustomerRegistration.css
 */
function CustomerRegistration() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirm: '',
  });
  const [terms, setTerms] = useState(false);
  const [errors, setErrors] = useState({});
  const [banner, setBanner] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const set = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = {
      name: !form.name.trim(),
      email: !form.email.includes('@'),
      phone: form.phone.replace(/\D/g, '').length < 10,
      password: form.password.length < 8,
      confirm: !form.confirm || form.confirm !== form.password,
      terms: !terms,
    };
    setErrors(nextErrors);
    setBanner(null);
    if (Object.values(nextErrors).some(Boolean)) return;

    setSubmitting(true);
    try {
      await api.post('/auth/register', {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        password: form.password,
      });
      sessionStorage.setItem('irlam_pending_identifier', form.email.trim());
      navigate(`/verify-otp?identifier=${encodeURIComponent(form.email.trim())}`);
    } catch (error) {
      if (error.response?.data?.verificationPending) {
        navigate('/verify-otp?deliveryFailed=1&identifier=' + encodeURIComponent(form.email.trim()));
        return;
      }
      setBanner({
        title: 'Account could not be created',
        text: apiErrorMessage(error, 'An account with this email address already exists. Please sign in or reset your password.'),
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Customer Registration — Irlam Local Property Experience"
      image={detachedImage}
      imageAlt="Modern detached brick residence in Satellite, Ahmedabad"
      badgeIcon="person_add"
      badgeText="Free Customer Account"
      heading="Find your next home in Bodakdev faster."
      description="Create a personal account to save favourites, receive instant Ahmedabad property alerts, and request viewings in one tap."
      backTo="/"
      backLabel="Back to Website"
      mobileLink={{ to: '/login', label: 'Sign In' }}
      contentClassName="auth-content--tight"
      topRight={
        <div className="auth-topright">
          <p className="auth-topright__text">
            Already have an account?
            <Link to="/login" className="auth-topright__link auth-topright__link--underline">
              Sign in
            </Link>
          </p>
        </div>
      }
      panelExtra={
        <ul className="register-perks">
          <li className="register-perks__item">
            <span className="material-symbols-outlined register-perks__icon" aria-hidden="true">
              check_circle
            </span>
            <span>Save &amp; compare up to 4 Bodakdev &amp; Satellite homes</span>
          </li>
          <li className="register-perks__item">
            <span className="material-symbols-outlined register-perks__icon" aria-hidden="true">
              check_circle
            </span>
            <span>Track viewing requests and valuation updates</span>
          </li>
        </ul>
      }
    >
      <div className="auth-heading-block">
        <h1 className="auth-title">Create Your Account</h1>
        <p className="auth-subtitle">
          Register in under a minute. We&apos;ll send a 6-digit verification code to confirm
          your details.
        </p>
      </div>

      <AuthBanner type={banner ? 'error' : null} title={banner?.title} text={banner?.text} />

      <form onSubmit={handleSubmit} className="auth-form" noValidate>
        <AuthTextField
          id="reg-name"
          label="Full name"
          icon="person"
          type="text"
          autoComplete="name"
          placeholder="e.g. Priya Sharma"
          error={errors.name}
          errorText="Please enter your full name."
          value={form.name}
          onChange={set('name')}
        />

        <AuthTextField
          id="reg-email"
          label="Email address"
          icon="mail"
          type="email"
          autoComplete="email"
          placeholder="e.g. priya.sharma@mail.co.in"
          error={errors.email}
          errorText="Please enter a valid email address."
          value={form.email}
          onChange={set('email')}
        />

        <AuthTextField
          id="reg-phone"
          label="Phone number"
          icon="call"
          type="tel"
          autoComplete="tel"
          placeholder="e.g. +91 98765 43210"
          error={errors.phone}
          errorText="Please enter a valid UK telephone or mobile number."
          value={form.phone}
          onChange={set('phone')}
        />

        <div className="register-password-grid">
          <AuthPasswordField
            id="reg-password"
            label="Password"
            icon={null}
            autoComplete="new-password"
            placeholder="Min. 8 characters"
            error={errors.password}
            errorText="Use at least 8 characters."
            value={form.password}
            onChange={set('password')}
          />
          <AuthPasswordField
            id="reg-confirm"
            label="Confirm password"
            icon={null}
            autoComplete="new-password"
            placeholder="Repeat password"
            error={errors.confirm}
            errorText="Passwords do not match."
            value={form.confirm}
            onChange={set('confirm')}
          />
        </div>

        <div className="register-terms">
          <label className="register-terms__label">
            <input
              id="reg-terms"
              type="checkbox"
              className="auth-checkbox"
              checked={terms}
              onChange={(e) => setTerms(e.target.checked)}
            />
            <span className="register-terms__text">
              I agree to the{' '}
              <Link to="/terms-conditions" className="register-terms__link">
                Terms &amp; Conditions
              </Link>{' '}
              and{' '}
              <Link to="/privacy-policy" className="register-terms__link">
                Privacy Policy
              </Link>
              .
            </span>
          </label>
          {errors.terms && (
            <span role="alert" className="register-terms__error">
              You must accept the terms and conditions to register.
            </span>
          )}
        </div>

        <AuthSubmitButton loading={submitting} label="Create Account" loadingLabel="Creating Account..." />
      </form>
    </AuthLayout>
  );
}

export default CustomerRegistration;







