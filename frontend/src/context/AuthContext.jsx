import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { api } from "../api/client";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const data = await api("/auth/me");
      setUser(data.user);
      return data.user;
    } catch {
      setUser(null);
      return null;
    }
  }, []);

  useEffect(() => {
    let active = true;
    api("/auth/me")
      .then((data) => active && setUser(data.user))
      .catch(() => active && setUser(null))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  async function login({ email, password, role }) {
    await api("/auth/login", { method: "POST", body: { email, password, role } });
    return refresh();
  }

  async function register(form) {
    await api("/auth/register", { method: "POST", body: form });
    return login({ email: form.email, password: form.password });
  }

  async function logout() {
    try {
      await api("/auth/logout", { method: "POST" });
    } finally {
      setUser(null);
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider.");
  return context;
}

// eslint-disable-next-line react-refresh/only-export-components
export function roleHome(user) {
  if (user?.role === "job_seeker") return "/seeker/dashboard";
  if (user?.role === "employer") return "/company/dashboard";
  if (user?.role === "admin") return "/admin";
  return "/dashboard";
}
