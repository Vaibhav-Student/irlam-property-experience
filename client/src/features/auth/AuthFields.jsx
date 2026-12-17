import { useState } from 'react';
import './Auth.css';

/** Error / success feedback banner, as in the Stitch auth screens. */
export function AuthBanner({ type, title, text }) {
  if (!type) return null;
  const isError = type === 'error';
  return (
    <div role={isError ? 'alert' : 'status'} className={`auth-banner auth-banner--${type}`}>
      <span className="material-symbols-outlined auth-banner__icon" aria-hidden="true">
        {isError ? 'error' : 'check_circle'}
      </span>
      <div className="auth-banner__body">
        <span className="auth-banner__title">{title}</span>
        <span className="auth-banner__text">{text}</span>
      </div>
    </div>
  );
}

/** Labelled text input with a leading Material icon and inline error. */
export function AuthTextField({ id, label, icon, error, errorText, ...inputProps }) {
  return (
    <label htmlFor={id} className="auth-field">
      <span className="auth-field__label">{label}</span>
      <span className="auth-field__control">
        {icon && (
          <span className="material-symbols-outlined auth-field__icon" aria-hidden="true">
            {icon}
          </span>
        )}
        <input
          id={id}
          aria-invalid={error || undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`auth-input ${error ? 'auth-input--error' : ''} ${icon ? '' : 'auth-input--no-icon'}`}
          {...inputProps}
        />
      </span>
      {error && (
        <span id={`${id}-error`} role="alert" className="auth-field__error">
          {errorText}
        </span>
      )}
    </label>
  );
}

/** Password input with a show/hide toggle. */
export function AuthPasswordField({ id, label, icon = 'lock', error, errorText, ...inputProps }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="auth-field">
      <label htmlFor={id} className="auth-field__label">
        {label}
      </label>
      <div className="auth-field__control">
        {icon && (
          <span className="material-symbols-outlined auth-field__icon" aria-hidden="true">
            {icon}
          </span>
        )}
        <input
          id={id}
          type={visible ? 'text' : 'password'}
          aria-invalid={error || undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`auth-input auth-input--password ${error ? 'auth-input--error' : ''} ${icon ? '' : 'auth-input--no-icon'}`}
          {...inputProps}
        />
        <button
          type="button"
          aria-label={visible ? 'Hide password' : 'Show password'}
          onClick={() => setVisible((v) => !v)}
          className="auth-password-toggle"
        >
          <span className="material-symbols-outlined" aria-hidden="true">
            {visible ? 'visibility_off' : 'visibility'}
          </span>
        </button>
      </div>
      {error && (
        <span id={`${id}-error`} role="alert" className="auth-field__error">
          {errorText}
        </span>
      )}
    </div>
  );
}

/** Primary navy submit button with the Stitch loading state. */
export function AuthSubmitButton({ loading, label, loadingLabel }) {
  return (
    <button type="submit" disabled={loading} className="auth-btn">
      {loading && (
        <span className="material-symbols-outlined auth-btn__spinner" aria-hidden="true">
          progress_activity
        </span>
      )}
      <span>{loading ? loadingLabel : label}</span>
    </button>
  );
}

const PREVIEW_STATES = ['default', 'validation', 'error', 'loading', 'success'];

/** "Preview state" control strip present in every Stitch auth screen. */
export function PreviewControls({ state, onPreview }) {
  return (
    <div className="auth-preview">
      <span className="auth-preview__label">Preview state:</span>
      <div className="auth-preview__group" role="group" aria-label="Preview form states">
        {PREVIEW_STATES.map((mode) => (
          <button
            key={mode}
            type="button"
            onClick={() => onPreview(mode)}
            className={`auth-preview__btn ${state === mode ? 'is-active' : ''}`}
          >
            {mode}
          </button>
        ))}
      </div>
    </div>
  );
}

/** Icon tile + heading block used on OTP / Forgot / Reset screens. */
export function AuthHeading({ icon, title, children }) {
  return (
    <div className="auth-heading-block">
      {icon && (
        <div className="auth-icon-tile">
          <span className="material-symbols-outlined" aria-hidden="true">
            {icon}
          </span>
        </div>
      )}
      <h1 className="auth-title">{title}</h1>
      <p className="auth-subtitle">{children}</p>
    </div>
  );
}

