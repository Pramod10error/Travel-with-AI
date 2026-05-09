import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { supabase } from "@/integrations/supabase/client";
import type { User, Session } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

// ─── Types ───────────────────────────────────────────────────────────────────

type Profile = Database["public"]["Tables"]["profiles"]["Row"];

interface AuthContextType {
  user: User | null;
  session: Session | null;
  profile: Profile | null;
  loading: boolean;
  signUp: (
    email: string,
    password: string,
    name?: string,
  ) => Promise<{ error: any }>;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signOut: () => Promise<void>;
  updateProfile: (updates: { full_name?: string; avatar_url?: string }) => Promise<{ error: any }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// ─── Mock auth helpers (offline / network error fallback) ─────────────────────

const MOCK_USERS_KEY = "tripsync_mock_users";
const MOCK_SESSION_KEY = "tripsync_mock_session";

const isNetworkError = (error: any): boolean => {
  const message = String(error?.message || "").toLowerCase();
  return (
    message.includes("fetch") ||
    message.includes("err_name_not_resolved") ||
    message.includes("network") ||
    message.includes("failed to fetch")
  );
};

const loadMockUsers = () => {
  try {
    const stored = window.localStorage.getItem(MOCK_USERS_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
};

const saveMockUsers = (users: any[]) => {
  window.localStorage.setItem(MOCK_USERS_KEY, JSON.stringify(users));
};

const loadMockSession = () => {
  try {
    const stored = window.localStorage.getItem(MOCK_SESSION_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
};

const saveMockSession = (session: any) => {
  if (session) {
    window.localStorage.setItem(MOCK_SESSION_KEY, JSON.stringify(session));
  } else {
    window.localStorage.removeItem(MOCK_SESSION_KEY);
  }
};

const createMockUser = (email: string, password: string, name?: string) => {
  const user = {
    id: crypto.randomUUID(),
    email,
    aud: "authenticated",
    role: "authenticated",
    app_metadata: { provider: "email" },
    user_metadata: { full_name: name || "" },
    created_at: new Date().toISOString(),
  } as unknown as User;
  return { email, password, user };
};

const buildMockSession = (user: User): Session =>
  ({
    access_token: "mock-access-token",
    token_type: "bearer",
    expires_in: 3600,
    expires_at: Math.floor(Date.now() / 1000) + 3600,
    refresh_token: "mock-refresh-token",
    provider_token: null,
    provider_refresh_token: null,
    user,
  }) as unknown as Session;

// ─── Provider ────────────────────────────────────────────────────────────────

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [usingMockAuth, setUsingMockAuth] = useState(false);

  // Fetch the user's profile from the profiles table
  const fetchProfile = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", userId)
        .single();
      if (!error && data) {
        setProfile(data);
      }
    } catch {
      // Silently ignore — profile is optional for core functionality
    }
  };

  useEffect(() => {
    // Listen for auth state changes (login / logout / token refresh)
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
      setUser(newSession?.user ?? null);
      if (newSession?.user) {
        // Defer profile fetch to avoid deadlock inside the auth callback
        setTimeout(() => fetchProfile(newSession.user.id), 0);
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    // Initial session check
    supabase.auth
      .getSession()
      .then(({ data: { session: initialSession } }) => {
        setSession(initialSession);
        setUser(initialSession?.user ?? null);
        if (initialSession?.user) {
          fetchProfile(initialSession.user.id);
        }
        setLoading(false);
      })
      .catch((err: any) => {
        if (isNetworkError(err)) {
          const mockSession = loadMockSession();
          setUsingMockAuth(true);
          setSession(mockSession);
          setUser(mockSession?.user ?? null);
        }
        setLoading(false);
      });

    return () => subscription.unsubscribe();
  }, []);

  // ── Mock auth methods ────────────────────────────────────────────────────

  const mockSignUp = async (email: string, password: string, name?: string) => {
    const users = loadMockUsers();
    if (users.some((item: any) => item.email === email)) {
      return { error: { message: "Email already registered." } };
    }
    const record = createMockUser(email, password, name);
    users.push(record);
    saveMockUsers(users);
    const mockSession = buildMockSession(record.user);
    saveMockSession(mockSession);
    setSession(mockSession);
    setUser(record.user);
    setUsingMockAuth(true);
    return { error: null };
  };

  const mockSignIn = async (email: string, password: string) => {
    const users = loadMockUsers();
    const record = users.find((item: any) => item.email === email);
    if (!record) return { error: { message: "User not found." } };
    if (record.password !== password) return { error: { message: "Incorrect password." } };
    const mockSession = buildMockSession(record.user);
    saveMockSession(mockSession);
    setSession(mockSession);
    setUser(record.user);
    setUsingMockAuth(true);
    return { error: null };
  };


  // ── Real Supabase auth methods ───────────────────────────────────────────

  const signUp = async (email: string, password: string, name?: string) => {
    if (usingMockAuth) return await mockSignUp(email, password, name);
    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
          data: { full_name: name || "" },
        },
      });
      if (error) {
        if (isNetworkError(error)) return await mockSignUp(email, password, name);
        return { error: { ...error, message: error.message } };
      }
      return { error: null };
    } catch (err: any) {
      if (isNetworkError(err)) return await mockSignUp(email, password, name);
      return { error: { message: err?.message || "An error occurred. Please try again." } };
    }
  };

  const signIn = async (email: string, password: string) => {
    if (usingMockAuth) return await mockSignIn(email, password);
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        if (isNetworkError(error)) return await mockSignIn(email, password);
        return { error: { ...error, message: error.message } };
      }
      return { error: null };
    } catch (err: any) {
      if (isNetworkError(err)) return await mockSignIn(email, password);
      return { error: { message: err?.message || "An error occurred. Please try again." } };
    }
  };


  const signOut = async () => {
    if (usingMockAuth) {
      saveMockSession(null);
      setSession(null);
      setUser(null);
      setProfile(null);
      setUsingMockAuth(false);
      return;
    }
    await supabase.auth.signOut();
    setProfile(null);
  };

  const updateProfile = async (updates: { full_name?: string; avatar_url?: string }) => {
    if (!user) return { error: { message: "Not authenticated." } };
    try {
      const { error } = await supabase
        .from("profiles")
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq("id", user.id);
      if (error) return { error };
      // Re-fetch to keep local state in sync
      await fetchProfile(user.id);
      return { error: null };
    } catch (err: any) {
      return { error: { message: err?.message || "Failed to update profile." } };
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        profile,
        loading,
        signUp,
        signIn,
        signOut,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
