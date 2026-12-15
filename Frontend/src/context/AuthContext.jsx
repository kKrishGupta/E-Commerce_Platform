import React, { createContext, useEffect, useState } from "react";
import { API_URL } from "../config/api";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthReady, setIsAuthReady] = useState(false);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");

    const parsedUser = savedUser ? JSON.parse(savedUser) : null;
    if (parsedUser) setUser(parsedUser);

    const token = localStorage.getItem("token") || parsedUser?.token || "";
    if (!token) {
      setIsAuthReady(true);
      return;
    }

    fetch(`${API_URL}/api/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(async (response) => {
        const data = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(data?.message || "Session expired");
        const refreshedUser = { ...data.user, token };
        setUser(refreshedUser);
        localStorage.setItem("user", JSON.stringify(refreshedUser));
      })
      .catch(() => {
        localStorage.removeItem("user");
        localStorage.removeItem("token");
        setUser(null);
      })
      .finally(() => setIsAuthReady(true));
  }, []);

  const login = (userData, token) => {
    const authenticatedUser = token
      ? {
          ...userData,
          token,
        }
      : userData;

    setUser(authenticatedUser);
    localStorage.setItem("user", JSON.stringify(authenticatedUser));

    if (token) {
      localStorage.setItem("token", token);
    }
  };

  const logout = async () => {
    setUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    try {
      await fetch("/api/auth/logout", {
        method: "POST",
      });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthReady,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
