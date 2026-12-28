import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { authService } from '../../services/auth/authService';
import type { AuthUser } from '../../types/models';

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  isOwner: boolean;
  supabaseConfigured: boolean;
  signIn: (email: string, password: string) => Promise<AuthUser>;
  signInDemoOwner: () => Promise<AuthUser>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    authService
      .getSessionUser()
      .then((sessionUser) => {
        if (active) {
          setUser(sessionUser);
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    const signedIn = await authService.signInWithPassword(email, password);
    setUser(signedIn);
    return signedIn;
  }, []);

  const signInDemoOwner = useCallback(async () => {
    const demoUser = await authService.signInDemoOwner();
    setUser(demoUser);
    return demoUser;
  }, []);

  const signOut = useCallback(async () => {
    await authService.signOut();
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isOwner: Boolean(user && user.role === 'owner'),
        supabaseConfigured: authService.isConfigured(),
        signIn,
        signInDemoOwner,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
