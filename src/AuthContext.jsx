import { createContext, useContext, useState } from "react";
import * as api from "./api";

const AuthContext = createContext(null);
const STORAGE_KEY = "auth";

function loadSaved() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { user: null, token: null };
  } catch {
    return { user: null, token: null };
  }
}

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(loadSaved);

  const save = ({ user, token }) => {
    const next = { user, token };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setAuth(next);
  };

  const value = {
    user: auth.user,
    token: auth.token,
    isLoggedIn: !!auth.token,
    register: async (form) => save(await api.register(form)),
    login: async (form) => save(await api.login(form)),
    logout: () => {
      localStorage.removeItem(STORAGE_KEY);
      setAuth({ user: null, token: null });
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
