import { createContext, useContext, useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getUserProfile, csrfCookie } from "@/lib/api";

type AuthContextType = {
  user: any | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (token: string, user: any) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const queryClient = useQueryClient();
  const [token, setToken] = useState<string | null>(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("token");
    }
    return null;
  });

  // Inicializar CSRF una sola vez al montar la app
  useEffect(() => {
    csrfCookie().catch(console.error);
  }, []);

  const { data: user, isLoading } = useQuery({
    queryKey: ["auth-user"],
    queryFn: getUserProfile,
    enabled: !!token,
    retry: false,
  });

  const login = (newToken: string, userData: any) => {
    localStorage.setItem("token", newToken);
    setToken(newToken);
    queryClient.setQueryData(["auth-user"], userData);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    queryClient.setQueryData(["auth-user"], null);
    queryClient.clear();
  };

  // Logout si falla la validación del token
  useEffect(() => {
    if (token && !isLoading && !user) {
      logout();
    }
  }, [user, isLoading, token]);

  return (
    <AuthContext.Provider
      value={{
        user: user ?? null,
        isLoading,
        isAuthenticated: !!user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
