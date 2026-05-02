import React, { useEffect, useState, createContext, useContext } from 'react';
import { track } from './analytics';
/**
 * Mock authentication module.
 *
 * INTERFACE — designed so a real backend can replace these methods later
 * without changing consumers. Replace the localStorage logic in login/signup/logout
 * with API calls; keep the shape of `User` and the methods identical.
 */
export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}
interface AuthContextValue {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<User>;
  signup: (name: string, email: string, password: string) => Promise<User>;
  logout: () => void;
  updateProfile: (updates: Partial<Pick<User, 'name' | 'email'>>) => void;
}
const STORAGE_KEY = 'sc_mvp_user';
const AuthContext = createContext<AuthContextValue | null>(null);
export function AuthProvider({ children }: {children: ReactNode;}) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setUser(JSON.parse(raw));
    } catch {

      // ignore corrupt storage
    }setIsLoading(false);
  }, []);
  const persist = (u: User | null) => {
    setUser(u);
    if (u) localStorage.setItem(STORAGE_KEY, JSON.stringify(u));else
    localStorage.removeItem(STORAGE_KEY);
  };
  const login: AuthContextValue['login'] = async (email, _password) => {
    // TODO(backend): POST /auth/login → returns User
    await new Promise((r) => setTimeout(r, 350));
    if (!email) throw new Error('Email required');
    const u: User = {
      id: `u_${Date.now()}`,
      name: email.split('@')[0] || 'Trader',
      email,
      createdAt: new Date().toISOString()
    };
    persist(u);
    track('user_logged_in', {
      email
    });
    return u;
  };
  const signup: AuthContextValue['signup'] = async (name, email, _password) => {
    // TODO(backend): POST /auth/signup → returns User
    await new Promise((r) => setTimeout(r, 400));
    if (!name || !email) throw new Error('Name and email required');
    const u: User = {
      id: `u_${Date.now()}`,
      name,
      email,
      createdAt: new Date().toISOString()
    };
    persist(u);
    track('user_signed_up', {
      email
    });
    return u;
  };
  const logout = () => {
    track('user_logged_out');
    persist(null);
  };
  const updateProfile: AuthContextValue['updateProfile'] = (updates) => {
    if (!user) return;
    const next = {
      ...user,
      ...updates
    };
    persist(next);
    track('profile_updated', {
      fields: Object.keys(updates)
    });
  };
  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        signup,
        logout,
        updateProfile
      }}>
      
      {children}
    </AuthContext.Provider>);

}
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}