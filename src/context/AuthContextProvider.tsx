import { useState } from "react";
import { AuthContext } from "./auth-context";
import { loginApi, signupApi } from "@/features/auth/services/authApi";
import type { SignupFormData } from "@/features/auth/schemas/signupSchema";
import type { MockUser } from "@/mocks/data/users";

export function AuthContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<MockUser | null>(() => {
    return localStorage.getItem("auth_token")
      ? ({ role: "viewer", name: "User" } as MockUser)
      : null;
  });

  const login = async (email: string, password: string) => {
    const data = await loginApi({ email, password });
    localStorage.setItem("auth_token", data.token);
    setUser(data.user);
  };

  const signup = async (data: SignupFormData) => {
    const res = await signupApi(data);
    localStorage.setItem("auth_token", res.token);
    setUser(res.user);
  };

  const logout = () => {
    localStorage.removeItem("auth_token");
    setUser(null);
  };

  const updateUser = (newName: string) => {
    console.log(`Updating user name to ${newName}...`);

    if (!user) return;
    setUser({ ...user, name: newName });
  };

  return (
    <AuthContext.Provider
      value={{
        updateUser,
        user,
        isAuthenticated: !!user,
        login,
        signup,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
