'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { api, setToken, getToken } from './api';
import type { AuthUser, CreatorProfile, BrandProfile } from '@/types';

interface Session {
  user: AuthUser;
  profile: CreatorProfile | BrandProfile | null;
}

interface AuthContextValue {
  user: AuthUser | null;
  profile: CreatorProfile | BrandProfile | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<AuthUser>;
  register: (input: {
    name: string;
    email: string;
    password: string;
    role: 'CREATOR' | 'BRAND';
    companyName?: string;
    location?: string;
  }) => Promise<AuthUser>;
  logout: () => Promise<void>;
  refresh: () => Promise<void>;
}

const AuthContext = React.createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<AuthUser | null>(null);
  const [profile, setProfile] = React.useState<CreatorProfile | BrandProfile | null>(null);
  const [loading, setLoading] = React.useState(true);
  const router = useRouter();

  const load = React.useCallback(async () => {
    if (!getToken()) {
      setUser(null);
      setProfile(null);
      setLoading(false);
      return;
    }
    try {
      const session = await api<Session>('/api/auth/me');
      setUser(session.user);
      setProfile(session.profile);
    } catch {
      // An expired or invalid token just means signed out.
      setToken(null);
      setUser(null);
      setProfile(null);
    } finally {
      setLoading(false);
    }
  }, []);

  React.useEffect(() => {
    void load();
  }, [load]);

  const login = React.useCallback(async (email: string, password: string) => {
    const result = await api<Session & { token: string }>('/api/auth/login', {
      method: 'POST',
      body: { email, password },
    });
    setToken(result.token);
    setUser(result.user);
    setProfile(result.profile);
    return result.user;
  }, []);

  const register = React.useCallback(
    async (input: {
      name: string;
      email: string;
      password: string;
      role: 'CREATOR' | 'BRAND';
      companyName?: string;
      location?: string;
    }) => {
      const result = await api<Session & { token: string }>('/api/auth/register', {
        method: 'POST',
        body: input,
      });
      setToken(result.token);
      setUser(result.user);
      setProfile(result.profile);
      return result.user;
    },
    []
  );

  const logout = React.useCallback(async () => {
    await api('/api/auth/logout', { method: 'POST' }).catch(() => undefined);
    setToken(null);
    setUser(null);
    setProfile(null);
    router.push('/');
  }, [router]);

  const value = React.useMemo(
    () => ({ user, profile, loading, login, register, logout, refresh: load }),
    [user, profile, loading, login, register, logout, load]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = React.useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}

/** Where a signed-in user belongs. */
export function homeFor(user: AuthUser | null): string {
  if (!user) return '/';
  if (user.role === 'ADMIN') return '/admin';
  if (user.role === 'BRAND') return '/brand/dashboard';
  return user.onboardingComplete ? '/creator/dashboard' : '/onboarding';
}

/**
 * Client-side route guard. The API independently enforces every rule - this
 * only decides what to render, it is never the security boundary.
 */
export function useRequireRole(role: 'CREATOR' | 'BRAND' | 'ADMIN') {
  const { user, loading } = useAuth();
  const router = useRouter();

  React.useEffect(() => {
    if (loading) return;
    if (!user) {
      router.replace(`/login?next=${encodeURIComponent(window.location.pathname)}`);
      return;
    }
    if (user.role !== role) router.replace(homeFor(user));
  }, [user, loading, role, router]);

  return { user, loading: loading || !user || user.role !== role };
}
