import { createContext, useCallback, useContext, useMemo, useState } from 'react';

/* Mock auth + registrations stored in localStorage.
   Replace login/logout/toggleRegistration with real API calls when the backend exists. */
const AuthContext = createContext(null);
const read = (k, fallback) => { try { return JSON.parse(localStorage.getItem(k)) ?? fallback; } catch { return fallback; } };

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => read('hackhub_user', null));
  const [registered, setRegistered] = useState(() => read('hackhub_registrations', []));

  const login = useCallback((u) => { localStorage.setItem('hackhub_user', JSON.stringify(u)); setUser(u); }, []);
  const logout = useCallback(() => { localStorage.removeItem('hackhub_user'); setUser(null); }, []);
  const toggleRegistration = useCallback((slug) => {
    setRegistered((prev) => {
      const next = prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug];
      localStorage.setItem('hackhub_registrations', JSON.stringify(next));
      return next;
    });
  }, []);

  const value = useMemo(() => ({ user, login, logout, registered, toggleRegistration }), [user, login, logout, registered, toggleRegistration]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);
