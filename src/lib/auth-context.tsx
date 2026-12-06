import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

interface AuthUser {
  id: string;
  phone: string;
  name?: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  isAuthOpen: boolean;
  pendingRedirect: string | null;
  openAuth: (redirectTo?: string) => void;
  closeAuth: () => void;
  setUser: (user: AuthUser, accessToken: string, refreshToken: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUserState] = useState<AuthUser | null>(() => {
    try {
      const stored = localStorage.getItem("bf_user");
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [pendingRedirect, setPendingRedirect] = useState<string | null>(null);

  const openAuth = useCallback((redirectTo?: string) => {
    setPendingRedirect(redirectTo ?? null);
    setIsAuthOpen(true);
  }, []);

  const closeAuth = useCallback(() => {
    setIsAuthOpen(false);
    setPendingRedirect(null);
  }, []);

  const setUser = useCallback((u: AuthUser, accessToken: string, refreshToken: string) => {
    setUserState(u);
    try {
      localStorage.setItem("bf_user", JSON.stringify(u));
      localStorage.setItem("bf_access_token", accessToken);
      localStorage.setItem("bf_refresh_token", refreshToken);
    } catch {}
  }, []);

  const logout = useCallback(() => {
    setUserState(null);
    try {
      localStorage.removeItem("bf_user");
      localStorage.removeItem("bf_access_token");
      localStorage.removeItem("bf_refresh_token");
    } catch {}
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthOpen, pendingRedirect, openAuth, closeAuth, setUser, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
