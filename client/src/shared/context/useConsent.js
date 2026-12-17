import { createContext, useContext } from 'react';

export const consentKey = 'irlam_cookie_preferences';
export const necessaryOnly = { analytics: false, functional: false, marketing: false };
export const acceptAll = { analytics: true, functional: true, marketing: true };

export function readConsent() {
  try {
    const value = JSON.parse(localStorage.getItem(consentKey));
    if (Object.keys(necessaryOnly).every(key => typeof value?.[key] === 'boolean')) return value;
  } catch {
    // Invalid or unavailable storage leaves optional services off.
  }
  return null;
}

export const ConsentContext = createContext(null);
export function useConsent() {
  return useContext(ConsentContext);
}
