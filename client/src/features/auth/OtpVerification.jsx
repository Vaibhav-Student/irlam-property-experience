import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import AuthLayout from './AuthLayout';
import {
  AuthBanner,
  AuthHeading,
  AuthSubmitButton,
} from './AuthFields';
import { useAuth } from '../../shared/context/useAuth';
import api, { apiErrorMessage } from '../../shared/services/api';
import apartmentImage from '../../shared/assets/prop_apt_irlam_locks.jpg';
import './OtpVerification.css';

const EMPTY = ['', '', '', '', '', ''];

/** The backend accepts either { email } or { phone } as the identifier. */
function identifierPayload(identifier, extra = {}) {
  return identifier.includes('@')
    ? { email: identifier, ...extra }
    : { phone: identifier, ...extra };
}

function maskIdentifier(identifier) {
  if (!identifier) return '';
  if (!identifier.includes('@')) return identifier;
  const [local, domain] = identifier.split('@');
  return `${local.charAt(0)}***@${domain}`;
}

/**
 * OTP Verification — Stitch `otp_verification/code.html`, wired to
 * POST /api/auth/verify-otp and /resend-otp.
 *  - purpose=register (default): verifies the account, stores the JWT and
 *    routes to the dashboard.
 *  - purpose=reset: returns a reset token and routes to Reset Password.
 * Page styles: s../../shared/styles/OtpVerification.css
 */
function OtpVerification() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const { state } = useLocation();
  const [searchParams] = useSearchParams();

  const purpose = searchParams.get('purpose') || 'register';
  const identifier =
    searchParams.get('identifier') ||
    searchParams.get('email') ||
    sessionStorage.getItem('irlam_pending_identifier') ||
    '';

  const [digits, setDigits] = useState(EMPTY);
  const [showError, setShowError] = useState(false);
  const failed = searchParams.get('deliveryFailed') === '1';
  const [banner, setBanner] = useState(failed ? {type:'error', title:'Email delivery failed',
    text:'Your account was created. Select Resend code to try again.'} : null); // { type:'error'|'success', title, text }
  const [submitting, setSubmitting] = useState(false);
  const [resending, setResending] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(failed ? 0 : 45);
  const inputsRef = useRef([]);

  const expired = secondsLeft <= 0;

  useEffect(() => {
    if (expired) return undefined;
    const timer = setInterval(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearInterval(timer);
  }, [expired]);

  const handleChange = (index) => (event) => {
    const raw = event.target.value.replace(/\D/g, '');
    if (raw.length >= 6) {
      setDigits(raw.slice(0, 6).split(''));
      setShowError(false);
      inputsRef.current[5]?.focus();
      return;
    }
    const value = raw.slice(-1);
    setDigits((prev) => prev.map((d, i) => (i === index ? value : d)));
    setShowError(false);
    if (value && index < 5) inputsRef.current[index + 1]?.focus();
  };

  const handleKeyDown = (index) => (event) => {
    if (event.key === 'Backspace' && !digits[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handlePaste = (event) => {
    const pasted = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (pasted) {
      event.preventDefault();
      setShowError(false);
      setDigits(Array.from({ length: 6 }, (_, i) => pasted[i] || ''));
      inputsRef.current[Math.min(pasted.length, 5)]?.focus();
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setBanner(null);
    if (digits.join('').length < 6) {
      setShowError(true);
      return;
    }
    if (!identifier) {
      setBanner({
        type: 'error',
        title: 'Missing account details',
        text: 'We do not know which account to verify. Please start again from registration or forgot password.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const otp = digits.join('');
      if (purpose === 'reset') {
        const { data } = await api.post(
          '/auth/verify-otp',
          identifierPayload(identifier, { otp, purpose: 'reset' })
        );
        navigate('/reset-password', { replace:true, state:{ identifier, resetToken:data.resetToken } });
        return;
      }
      const { data } = await api.post('/auth/verify-otp', identifierPayload(identifier, { otp }));
      sessionStorage.removeItem('irlam_pending_identifier');
      login(data.token, data.user, state?.remember ?? true);
      navigate(state?.from || '/customer-dashboard', { replace: true });
    } catch (error) {
      setBanner({
        type: 'error',
        title: 'Invalid or expired code',
        text: apiErrorMessage(error, 'That verification code does not match. Please check your messages or request a new code.'),
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleResend = async () => {
    if (!expired || !identifier || resending) return;
    setResending(true);
    setBanner(null);
    try {
      await api.post('/auth/resend-otp', identifierPayload(identifier));
      setSecondsLeft(45);
      setDigits(EMPTY);
      setShowError(false);
      setBanner({
        type: 'success',
        title: 'New code requested',
        text: 'Check your inbox and spam folder. Only the latest code works.',
      });
      inputsRef.current[0]?.focus();
    } catch (error) {
      setBanner({
        type: 'error',
        title: 'Could not resend code',
        text: apiErrorMessage(error, 'Please wait a moment and try again.'),
      });
    } finally {
      setResending(false);
    }
  };

  return (
    <AuthLayout
      title="OTP Verification — Irlam Local Property Experience"
      image={apartmentImage}
      imageAlt="Bright modern living room inside an Bodakdev family home"
      badgeIcon="shield"
      badgeText="Two-Step Security"
      heading="Confirming your identity keeps your account safe."
      description="Enter the six-digit security code we sent to protect your saved properties, viewing bookings, and personal details."
      backTo="/login"
      backLabel="Back to Login"
      mobileLink={{ to: '/login', label: 'Back to Login' }}
      topRight={
        <div className="auth-topright">
          <Link to="/login" className="auth-topright__link">
            <span className="material-symbols-outlined" aria-hidden="true">
              arrow_back
            </span>
            <span>Use a different account</span>
          </Link>
        </div>
      }
    >
      <AuthHeading icon="mail" title="Verify Your Code">
        {identifier ? (
          <>
            Check the email inbox for the account associated with{' '}
            <strong className="otp-timer__count">{maskIdentifier(identifier)}</strong>.
          </>
        ) : (
          'Enter the 6-digit verification code sent to your registered email.'
        )}
      </AuthHeading>

      <AuthBanner type={banner?.type} title={banner?.title} text={banner?.text} />

      {!identifier && (
        <p className="auth-page-note">
          No account details found.{' '}
          <Link to="/register" className="auth-inline-link">
            Register
          </Link>{' '}
          or{' '}
          <Link to="/forgot-password" className="auth-inline-link">
            forgot password
          </Link>{' '}
          to receive a code.
        </p>
      )}

      <form onSubmit={handleSubmit} className="auth-form" noValidate>
        <div className="auth-field">
          <span className="auth-field__label">Enter 6-digit code</span>
          <div className="otp-grid" role="group" aria-label="Six digit verification code">
            {digits.map((digit, index) => (
              <input
                key={index}
                ref={(el) => {
                  inputsRef.current[index] = el;
                }}
                type="text"
                inputMode="numeric"
                autoComplete={index === 0 ? 'one-time-code' : 'off'}
                maxLength={index === 0 ? 6 : 1}
                aria-label={`Digit ${index + 1}`}
                aria-invalid={showError && !digit ? true : undefined}
                value={digit}
                onChange={handleChange(index)}
                onKeyDown={handleKeyDown(index)}
                onPaste={handlePaste}
                className={`otp-digit ${showError && !digit ? 'is-error' : ''}`}
              />
            ))}
          </div>
          {showError && (
            <span role="alert" className="otp-error">
              Please enter all 6 digits of your verification code.
            </span>
          )}
        </div>

        <div className="otp-timer">
          <div className="otp-timer__left">
            <span className="material-symbols-outlined otp-timer__icon" aria-hidden="true">
              timer
            </span>
            {expired ? (
              <span>Did not receive a code?</span>
            ) : (
              <span>
                Code valid for 10 minutes. Resend in{' '}
                <strong className="otp-timer__count">
                  00:{String(secondsLeft).padStart(2, '0')}
                </strong>
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={handleResend}
            disabled={!expired || resending}
            className={`otp-resend ${expired ? 'is-ready' : ''}`}
          >
            {resending ? 'Sending…' : 'Resend OTP'}
          </button>
        </div>

        <AuthSubmitButton loading={submitting} label="Verify Code" loadingLabel="Verifying..." />
      </form>
    </AuthLayout>
  );
}

export default OtpVerification;







