import { useState } from 'react';
import { Link } from 'react-router-dom';
import { acceptAll, necessaryOnly, useConsent } from '../context/useConsent';
import useResource from '../services/useResource';
import './CookiePreferences.css';

const categories = [
  ['functional', 'Functional', 'Load embedded Google Maps. Google receives your device and location request details and may set cookies.'],
  ['analytics', 'Analytics', 'Allow visits to be measured. No analytics tracker is currently installed.'],
  ['marketing', 'Marketing', 'Allow personalised advertising. No advertising tracker is currently installed.'],
];

export default function CookiePreferences({ banner = false }) {
  const { data } = useResource('/content/settings');
  const { choices, save, temporary } = useConsent();
  const [expanded, setExpanded] = useState(!banner);
  const [draft, setDraft] = useState(null);
  const [saved, setSaved] = useState(null);
  // A change in another tab supersedes any unsaved choices from the old settings.
  const current = draft && draft.base === choices ? draft.value : choices ?? necessaryOnly;
  const Heading = banner ? 'h2' : 'h1';

  function apply(next) {
    save(next);
    setDraft(null);
    setSaved(next);
  }

  return <section className={'consent-card' + (banner ? ' consent-banner' : '')} aria-labelledby="cookie-heading">
    <Heading id="cookie-heading">{banner ? 'Your cookie choices' : 'Cookie preferences'}</Heading>
    {data?.cookieBannerText && <p>{data.cookieBannerText}</p>}
    <p>We use essential storage for sign-in and your cookie choices.
      Optional services like Google Maps stay off until you allow them.
      You can change your choices in Cookie Settings. <Link to="/privacy-policy">Privacy policy</Link></p>
    <div className="consent-actions">
      <button id="accept-all-btn" onClick={() => apply(acceptAll)}>Accept all</button>
      <button id="reject-btn" onClick={() => apply(necessaryOnly)}>Reject non-essential</button>
      {banner && <button className="consent-edit" aria-expanded={expanded}
        onClick={() => setExpanded(!expanded)}>{expanded ? 'Hide options' : 'Customise preferences'}</button>}
    </div>
    {expanded && <form onSubmit={event => { event.preventDefault(); apply(current); }}>
      <label><span><strong>Strictly necessary</strong>Always active for essential site features.</span>
        <input type="checkbox" checked disabled /></label>
      {categories.map(([key, title, description]) => <label key={key}>
        <span><strong>{title}</strong>{description}</span>
        <input id={'ck-' + key} type="checkbox" checked={current[key]}
          onChange={event => {
            setSaved(null);
            setDraft({ base: choices, value: { ...current, [key]: event.target.checked } });
          }} />
      </label>)}
      <button type="submit">Save preferences</button>
    </form>}
    {temporary ? <p role="alert">Storage unavailable. Your choice applies until the page reloads.</p>
      : <p role="status">{saved && saved === choices ? 'Preferences saved in this browser.' : ''}</p>}
  </section>;
}
