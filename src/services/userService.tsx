import { httpRequest } from "./httpService";

export type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  password: string;
};

export async function getUsers(token: string) {
  return httpRequest<User[]>("/users/get-all", "GET", undefined, token);
}

export async function createUser(data: Omit<User, "id" | "password">, token: string) {
  return httpRequest<User>("/users/create", "POST", data, token);
}

export async function updateUser(id: string, data: Partial<User>, token: string) {
  return httpRequest<User>(`/users/update/${id}`, "PUT", data, token);
}

export async function deleteUser(id: string, token: string) {
  return httpRequest<void>(`/users/delete/${id}`, "DELETE", undefined, token);
}
