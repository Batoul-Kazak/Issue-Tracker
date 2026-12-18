import apiClient from "@/lib/api/axios";
import type { LoginFormData } from "../schemas/loginSchema";
import type { SignupFormData } from "../schemas/signupSchema";
import type { MockUser } from "@/mocks/data/users";

interface AuthResponse {
  token: string;
  user: MockUser;
}

export interface updateProfilePayload {
  displayName: string;
}

export interface updateProfileResponse {
  id: string;
  name: string;
  email: string;
  role: string;
}

export async function loginApi(data: LoginFormData): Promise<AuthResponse> {
  const response = await apiClient.post<AuthResponse>("/auth/login", data);
  return response.data;
}

export async function signupApi(data: SignupFormData): Promise<AuthResponse> {
  const response = await apiClient.post<AuthResponse>("/auth/register", data);
  return response.data;
}

export async function updateUserProfileApi(data: updateProfilePayload) {
  // partial update
  const response = await apiClient.patch<updateProfileResponse>(
    "/users/me",
    data,
  );
  return response.data;
}
