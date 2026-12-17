import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AuthLayout from './AuthLayout';
import {
  AuthBanner,
  AuthPasswordField,
  AuthSubmitButton,
  AuthTextField,
} from './AuthFields';
import { useAuth } from '../../shared/context/useAuth';
import api, { apiErrorMessage } from '../../shared/services/api';
import heroImage from '../../shared/assets/hero_irlam_home.jpg';
import './CustomerLogin.css';

/**
 * Customer Login — Stitch `customer_login/code.html`, wired to
 * POST /api/auth/login. On success the JWT is stored and the user is
 * routed to their dashboard (or back to the page they asked for).
 * Page styles: s../../shared/styles/CustomerLogin.css
 */
function CustomerLogin() {
  const { user, loading: authLoading, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState({ identifier: false, password: false });
  const [banner, setBanner] = useState(null); // { title, text } | null
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!authLoading && user) {
      navigate(user.role === 'admin' ? '/agency-admin-dashboard' : '/customer-dashboard', {
        replace: true,
      });
    }
  }, [user, authLoading, navigate]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const idError =
      !identifier.trim() || (!identifier.includes('@') && identifier.replace(/\D/g, '').length < 10);
    const pwError = !password || password.length < 8;
    setErrors({ identifier: idError, password: pwError });
    setBanner(null);
    if (idError || pwError) return;

    setSubmitting(true);
    try {
      const { data } = await api.post('/auth/login', {
        identifier: identifier.trim(),
        password,
      });
      login(data.token, data.user, remember);
      const from = location.state?.from;
      const defaultDest =
        data.user?.role === 'admin' ? '/agency-admin-dashboard' : '/customer-dashboard';
      navigate(from && from !== '/login' ? from : defaultDest, { replace: true });
    } catch (error) {
      if (error.response?.data?.verificationPending) {
        navigate('/verify-otp?identifier=' + encodeURIComponent(identifier.trim()), {
          state:{ remember, from:location.state?.from },
        });
        return;
      }
      setBanner({
        title: 'Sign-in unsuccessful',
        text: apiErrorMessage(error, 'We could not verify those credentials. Please check your email or password and try again.'),
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      title="Customer Login — Irlam Local Property Experience"
      image={heroImage}
      imageAlt="Detached brick family home in Bodakdev with landscaped front garden"
      badgeIcon="verified_user"
      badgeText="Ahmedabad Customer Portal"
      heading="Your Bodakdev & Satellite property hub."
      description="Sign in to manage your saved homes, track upcoming viewing appointments, and compare Ahmedabad listings side by side."
      backTo="/"
      backLabel="Back to Website"
      mobileLink={{ to: '/', label: 'Home' }}
      topRight={
        <div className="auth-topright">
          <p className="auth-topright__text">
            New to Irlam Local?
            <Link to="/register" className="auth-topright__link auth-topright__link--underline">
              Create account
            </Link>
          </p>
        </div>
      }
      panelExtra={
        <div className="login-stats">
          <div className="login-stats__item">
            <span className="login-stats__value">18+ Years</span>
            <span className="login-stats__label">Serving Bodakdev &amp; Satellite</span>
          </div>
          <div className="login-stats__item">
            <span className="login-stats__value">4.9 / 5.0</span>
            <span className="login-stats__label">Verified local homeowner rating</span>
          </div>
        </div>
      }
    >
      <div className="auth-heading-block">
        <h1 className="auth-title">Welcome Back</h1>
        <p className="auth-subtitle">
          Sign in with your email address or UK mobile number to access your saved properties
          and viewings.
        </p>
      </div>

      <AuthBanner type={banner ? 'error' : null} title={banner?.title} text={banner?.text} />

      <form onSubmit={handleSubmit} className="auth-form" noValidate>
        <AuthTextField
          id="login-identifier"
          label="Email or phone number"
          icon="mail"
          type="text"
          autoComplete="username"
          placeholder="e.g. priya.sharma@mail.co.in or +91 98765 43210"
          error={errors.identifier}
          errorText="Please enter a valid email address or UK phone number."
          value={identifier}
          onChange={(e) => setIdentifier(e.target.value)}
        />

        <AuthPasswordField
          id="login-password"
          label="Password"
          autoComplete="current-password"
          placeholder="Enter your password"
          error={errors.password}
          errorText="Please enter your password (at least 8 characters)."
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="login-remember-row">
          <label className="login-remember">
            <input
              id="login-remember"
              type="checkbox"
              className="auth-checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            />
            <span>Remember me</span>
          </label>
          <Link to="/forgot-password" className="login-forgot">
            Forgot password?
          </Link>
        </div>

        <AuthSubmitButton loading={submitting} label="Sign In" loadingLabel="Signing In..." />
      </form>

      <div className="login-create">
        <p className="login-create__text">
          <span>Don&apos;t have a customer account yet?</span>
          <Link to="/register" className="auth-inline-link">
            Create account
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}

export default CustomerLogin;







