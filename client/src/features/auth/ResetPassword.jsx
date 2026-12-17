import { useState } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import AuthLayout from './AuthLayout';
import {
  AuthBanner,
  AuthHeading,
  AuthPasswordField,
  AuthSubmitButton,
} from './AuthFields';
import { useAuth } from '../../shared/context/useAuth';
import api, { apiErrorMessage } from '../../shared/services/api';
import detachedImage from '../../shared/assets/prop_detached_cadishead.jpg';
import './ResetPassword.css';

/**
 * Reset Password — Stitch `reset_password/code.html`, wired to
 * POST /api/auth/reset-password using the reset token issued by the
 * OTP step. On success the user is signed in and routed to the dashboard.
 * Page styles: s../../shared/styles/ResetPassword.css
 */
function ResetPassword() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const { state } = useLocation();
  const identifier = state?.identifier ||
    searchParams.get('identifier') ||
    searchParams.get('email') ||
    sessionStorage.getItem('irlam_pending_identifier') ||
    '';
  const resetToken = state?.resetToken || '';

  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState({ password: false, confirm: false });
  const [banner, setBanner] = useState(() => resetToken ? null : {
        title: 'Reset link expired',
        text: 'This page needs a valid verification step first. Please request a new verification code.',
      });
  const [submitting, setSubmitting] = useState(false);

  const requirements = [
    { met: password.length >= 8, text: 'At least 8 characters' },
    { met: /\d/.test(password), text: 'Includes at least one number' },
  ];


  const handleSubmit = async (event) => {
    event.preventDefault();
    const pwError = password.length < 8;
    const confirmError = !confirm || confirm !== password;
    setErrors({ password: pwError, confirm: confirmError });
    if (pwError || confirmError) return;
    if (!resetToken || !identifier) {
      setBanner({
        title: 'Reset link expired',
        text: 'Your reset link has expired. Please request a new verification code.',
      });
      return;
    }
    setBanner(null);

    setSubmitting(true);
    try {
      const payload = identifier.includes('@')
        ? { email: identifier, resetToken, newPassword: password }
        : { phone: identifier, resetToken, newPassword: password };
      const { data } = await api.post('/auth/reset-password', payload);
      sessionStorage.removeItem('irlam_pending_identifier');
      login(data.token, data.user, true);
      navigate(data.user?.role === 'admin' ? '/agency-admin-dashboard' : '/customer-dashboard', {
        replace: true,
      });
    } catch (error) {
      setBanner({
        title: 'Could not update password',
        text: apiErrorMessage(error, 'Your reset link has expired. Please request a new verification code.'),
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Reset Password — Irlam Local Property Experience"
      image={detachedImage}
      imageAlt="Period cottage exterior in Satellite with brick facade"
      badgeIcon="enhanced_encryption"
      badgeText="Password Security"
      heading="Choose a strong new password."
      description="Once updated, you can sign straight back in to view your saved Ahmedabad homes and upcoming property appointments."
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
      <AuthHeading icon="password" title="Reset Password">
        Create a new password with at least 8 characters, including a mix of letters and numbers.
      </AuthHeading>

      <AuthBanner type={banner ? 'error' : null} title={banner?.title} text={banner?.text} />

      <form onSubmit={handleSubmit} className="auth-form" noValidate>
        <AuthPasswordField
          id="rp-password"
          label="New password"
          autoComplete="new-password"
          placeholder="Enter new password (e.g. a strong passphrase)"
          error={errors.password}
          errorText="Password must be at least 8 characters long."
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <AuthPasswordField
          id="rp-confirm"
          label="Confirm new password"
          icon="lock_check"
          autoComplete="new-password"
          placeholder="Re-enter new password"
          error={errors.confirm}
          errorText="Passwords do not match."
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
        />

        {/* Password Requirements Hint Box */}
        <div className="reset-requirements">
          <span className="reset-requirements__title">Password requirements</span>
          <ul className="reset-requirements__list">
            {requirements.map((req) => (
              <li key={req.text} className="reset-requirements__item">
                <span
                  className={`material-symbols-outlined reset-requirements__icon ${req.met ? 'is-met' : ''}`}
                  aria-hidden="true"
                >
                  {req.met ? 'check_circle' : 'radio_button_unchecked'}
                </span>
                <span>{req.text}</span>
              </li>
            ))}
          </ul>
        </div>

        <AuthSubmitButton loading={submitting} label="Update Password" loadingLabel="Updating Password..." />
      </form>

      {!resetToken && (
        <p className="auth-page-note">
          <Link to="/forgot-password" className="auth-inline-link">
            Request a new verification code
          </Link>
        </p>
      )}
    </AuthLayout>
  );
}

export default ResetPassword;







