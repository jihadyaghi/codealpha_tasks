import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axios";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [authLoading, setAuthLoading] = useState(true);

  const getCurrentUser = async () => {
    try {
      const storedToken = localStorage.getItem("token");

      if (!storedToken) {
        setUser(null);
        setToken(null);
        return;
      }

      const res = await api.get("/api/auth/me", {
        headers: {
          Authorization: `Bearer ${storedToken}`,
        },
      });

      setUser(res.data.user);
      setToken(storedToken);
    } catch (error) {
      console.log("Get current user error:", error);
      localStorage.removeItem("token");
      setToken(null);
      setUser(null);
    } finally {
      setAuthLoading(false);
    }
  };

  useEffect(() => {
    getCurrentUser();
  }, []);

  const register = async (formData) => {
    const res = await api.post("/api/auth/register", formData);

    localStorage.setItem("token", res.data.token);
    setToken(res.data.token);
    setUser(res.data.user);

    return res.data;
  };

  const login = async (formData) => {
    const res = await api.post("/api/auth/login", formData);

    localStorage.setItem("token", res.data.token);
    setToken(res.data.token);
    setUser(res.data.user);

    return res.data;
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        authLoading,
        register,
        login,
        logout,
        refreshUser: getCurrentUser,
        isLoggedIn: !!user,
        isAdmin: user?.role === "admin",
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
