import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from './AuthLayout';
import {
  AuthBanner,
  AuthHeading,
  AuthSubmitButton,
  AuthTextField,
} from './AuthFields';
import api, { apiErrorMessage } from '../../shared/services/api';
import semiImage from '../../shared/assets/prop_semi_liverpool_rd.jpg';
import './ForgotPassword.css';

/**
 * Forgot Password — Stitch `forgot_password/code.html`, wired to
 * POST /api/auth/forgot-password. On success the user is routed to the
 * OTP page (purpose=reset). Page styles: s../../shared/styles/ForgotPassword.css
 */
function ForgotPassword() {
  const navigate = useNavigate();
  const [identifier, setIdentifier] = useState('');
  const [error, setError] = useState(false);
  const [banner, setBanner] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setBanner(null);
    const value = identifier.trim();
    if (!value || (!value.includes('@') && value.replace(/\D/g, '').length < 10)) {
      setError(true);
      return;
    }
    setError(false);

    setSubmitting(true);
    try {
      await api.post('/auth/forgot-password', { identifier: value });
      sessionStorage.setItem('irlam_pending_identifier', value);
      navigate(`/verify-otp?purpose=reset&identifier=${encodeURIComponent(value)}`);
    } catch (err) {
      setBanner({
        title: err?.response?.status === 404 ? 'Account not found' : 'Could not send code',
        text: apiErrorMessage(err, "We couldn't find an account matching that email or phone number. Please check and try again."),
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Forgot Password — Irlam Local Property Experience"
      image={semiImage}
      imageAlt="Semi-detached property on C.G. Road in Bodakdev"
      badgeIcon="lock_reset"
      badgeText="Account Recovery"
      heading="Quick, secure access back to your account."
      description="Enter the email address or UK phone number linked to your profile and we will send a verification code right away."
      backTo="/login"
      backLabel="Back to Login"
      mobileLink={{ to: '/login', label: 'Back to Login' }}
      topRight={
        <div className="auth-topright">
          <Link to="/login" className="auth-topright__link">
            <span className="material-symbols-outlined" aria-hidden="true">
              arrow_back
            </span>
            <span>Return to Sign In</span>
          </Link>
        </div>
      }
    >
      <AuthHeading icon="key" title="Forgot Password?">
        No problem. Enter your registered email address or mobile number and we&apos;ll send a
        verification code to reset your password.
      </AuthHeading>

      <AuthBanner type={banner ? 'error' : null} title={banner?.title} text={banner?.text} />

      <form onSubmit={handleSubmit} className="auth-form" noValidate>
        <AuthTextField
          id="fp-identifier"
          label="Email or phone number"
          icon="mail"
          type="text"
          autoComplete="username"
          placeholder="e.g. priya.sharma@mail.co.in or +91 98765 43210"
          error={error}
          errorText="Please enter a valid email address or UK phone number."
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
        />

        <AuthSubmitButton
          loading={submitting}
          label="Send Verification Code"
          loadingLabel="Sending Code..."
        />
      </form>

      <div className="forgot-signin">
        <Link to="/login" className="forgot-signin__link">
          <span className="material-symbols-outlined forgot-signin__icon" aria-hidden="true">
            arrow_back
          </span>
          <span>Remembered your password? Sign in</span>
        </Link>
      </div>
    </AuthLayout>
  );
}

export default ForgotPassword;






