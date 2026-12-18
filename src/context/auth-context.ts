import type { SignupFormData } from "@/features/auth/schemas/signupSchema";
import type { MockUser } from "@/mocks/data/users";
import { createContext } from "react";
import { useContext } from "react";

type AuthContextType = {
  user: MockUser | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (data: SignupFormData) => Promise<void>;
  logout: () => void;
  updateUser: (newUser: string) => void;
};

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
);

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within an Auth Provider");
  }
  return context;
}
