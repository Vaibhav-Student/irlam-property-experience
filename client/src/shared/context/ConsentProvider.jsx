import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ConsentContext, consentKey, readConsent } from './useConsent';
import CookiePreferences from '../components/CookiePreferences';

export default function ConsentProvider({ children }) {
  const [choices, setChoices] = useState(readConsent);
  const [temporary, setTemporary] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    function sync(event) {
      if (event.key === consentKey || event.key === null) {
        setChoices(readConsent());
        setTemporary(false);
      }
    }
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);

  function save(next) {
    setChoices(next);
    try {
      localStorage.setItem(consentKey, JSON.stringify(next));
      setTemporary(false);
    } catch {
      setTemporary(true);
    }
  }

  const onSettings = /^\/cookie-consent-management\/?$/i.test(pathname);
  return <ConsentContext.Provider value={{ choices, save, temporary }}>
    {children}
    {!choices && !onSettings && <CookiePreferences banner />}
    {temporary && !onSettings && <p className="consent-warning" role="alert">
      Browser storage unavailable. Your choice applies until the page reloads.
    </p>}
  </ConsentContext.Provider>;
}
