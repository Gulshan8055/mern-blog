import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";
const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null),
    [loading, setLoading] = useState(true);
  useEffect(() => {
    if (localStorage.getItem("inkwell_token"))
      api
        .get("/auth/me")
        .then((r) => setUser(r.data.user))
        .catch(() => localStorage.removeItem("inkwell_token"))
        .finally(() => setLoading(false));
    else setLoading(false);
  }, []);
  const authenticate = async (path, data) => {
    const { data: result } = await api.post(`/auth/${path}`, data);
    localStorage.setItem("inkwell_token", result.token);
    setUser(result.user);
    return result.user;
  };
  const logout = () => {
    localStorage.removeItem("inkwell_token");
    setUser(null);
  };
  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login: (d) => authenticate("login", d),
        signup: (d) => authenticate("signup", d),
        logout,
        setUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
