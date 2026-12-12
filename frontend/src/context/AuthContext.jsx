import { createContext, useContext } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  function login(user, remember = false) {
    const storage = remember ? localStorage : sessionStorage;
    storage.setItem("careerconnect-user", JSON.stringify(user));
  }

  return (
    <AuthContext.Provider value={{ login }}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider.");
  return context;
}

// The only destination page currently implemented for signed-in users is Home.
export function roleHome() {
  return "/";
}
