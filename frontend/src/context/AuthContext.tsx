import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import type { Student } from "../types";
import { api } from "../lib/api";

interface AuthContextType {
  student: Student | null;
  token: string | null;
  login: (token: string, student: Student) => void;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [student, setStudent] = useState<Student | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const savedToken = localStorage.getItem("bugrecall_token");
    if (savedToken) {
      setToken(savedToken);
      api.auth
        .me()
        .then((s) => {
          setStudent(s);
          setIsLoading(false);
        })
        .catch(() => {
          localStorage.removeItem("bugrecall_token");
          setIsLoading(false);
        });
    } else {
      setIsLoading(false);
    }
  }, []);

  const login = (newToken: string, newStudent: Student) => {
    localStorage.setItem("bugrecall_token", newToken);
    setToken(newToken);
    setStudent(newStudent);
  };

  const logout = () => {
    localStorage.removeItem("bugrecall_token");
    setToken(null);
    setStudent(null);
  };

  return (
    <AuthContext.Provider value={{ student, token, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
