import { decodeToken } from "../utils/encryption/decode.utils";
import { httpRequest } from "./httpService";
import type { CustomJwtPayload } from "../types/auth";

export async function loginUser(email: string, password: string) {
  const token = await httpRequest<string>("/auth/login", "POST", { email, password });
  const decoded = decodeToken(token) as CustomJwtPayload;

  return {
    token: token,
    user: decoded.token,
  };
}

export async function registerUser(name: string, email: string, password: string) {
  return httpRequest("/auth/register", "POST", { name, email, password });
}

export async function logoutUser(token: string) {
  return httpRequest("/auth/logout", "POST", undefined, token);
}
