// Browser privacy settings can block even accessing the storage object.
export function browserStore(name) {
  return {
    getItem(key) {
      try { return globalThis[name].getItem(key); }
      catch { return null; }
    },
    setItem(key, value) {
      try { globalThis[name].setItem(key, value); return true; }
      catch { return false; }
    },
    removeItem(key) {
      try { globalThis[name].removeItem(key); }
      catch { /* Storage unavailable in this browser context. */ }
    },
  };
}

export const local = browserStore('localStorage');
export const session = browserStore('sessionStorage');
