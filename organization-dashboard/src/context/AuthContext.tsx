/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Provider } from "react-redux";
import store, { useAppDispatch } from "@/store/store";
import { Toaster } from "react-hot-toast";
import { AuthContextType, User, AuthState } from "@/types/auth";
import { getOrganizationProfile } from "@/store/slices/organizationSlice";
import Cookies from "js-cookie";
const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    lastLoggedInUser: undefined,
  });

  // Load last logged in user from localStorage on mount
  useEffect(() => {
    const lastUser = localStorage.getItem("lastLoggedInUser");
    if (lastUser) {
      setAuthState((prev) => ({
        ...prev,
        lastLoggedInUser: JSON.parse(lastUser),
      }));
    }
  }, []);

  const login = async (pin: string) => {
    try {
      // Here you would typically validate the PIN with your backend
      // For now, we'll simulate a successful login
      const user: User = {
        id: "1",
        name: "Mahesh Patel",
        phone: "+911234567890",
        avatar: "/avatar-placeholder.jpg",
      };

      setAuthState({
        user,
        isAuthenticated: true,
        lastLoggedInUser: user,
      });

      localStorage.setItem("lastLoggedInUser", JSON.stringify(user));
      localStorage.setItem("isAuthenticated", "true");
    } catch (error) {
      // console.error("Login failed:", error);
      throw error;
    }
  };

  const logout = () => {
    setAuthState((prev) => ({
      user: null,
      isAuthenticated: false,
      lastLoggedInUser: prev.lastLoggedInUser,
    }));
    localStorage.removeItem("isAuthenticated");
    Cookies.remove("organizationId");
  };

  return (
    <AuthContext.Provider
      value={{
        ...authState,
        login,
        logout,
      }}
    >
      <Provider store={store}>
        {children}
        <Toaster position="bottom-right" />
      </Provider>
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
