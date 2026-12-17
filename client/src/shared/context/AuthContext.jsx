import { AuthContext } from './useAuth';
import { useCallback, useEffect, useState } from 'react';
import api, { clearStoredToken, getStoredToken, storeToken } from '../../shared/services/api';



export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => getStoredToken());
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(() => !!getStoredToken());

  useEffect(() => {
    if (!token) return undefined;
    let cancelled = false;
    api
      .get('/auth/me')
      .then(({ data }) => {
        if (!cancelled) setUser(data.user);
      })
      .catch(() => {
        if (!cancelled) {
          clearStoredToken();
          setToken(null);
          setUser(null);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [token]);

  const login = useCallback((newToken, userData, remember = true) => {
    storeToken(newToken, remember);
    setToken(newToken);
    if (userData) setUser(userData);
  }, []);

  const logout = useCallback(() => {
    clearStoredToken();
    setToken(null);
    setUser(null);
    setLoading(false);
  }, []);

  useEffect(() => {
    window.addEventListener('irlam:expired', logout);
    return () => window.removeEventListener('irlam:expired', logout);
  }, [logout]);

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}
