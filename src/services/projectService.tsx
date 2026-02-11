import { httpRequest } from "./httpService";

export type Project = {
  id: string;
  name: string;
  description: string;
};

export async function getProjects(token: string) {
  return httpRequest<Project[]>("/projects/get-all", "GET", undefined, token);
}

export async function createProject(data: Omit<Project, "id">, token: string) {
  return httpRequest<Project>("/projects/create", "POST", data, token);
}

export async function updateProject(id: string, data: Omit<Project, "id">, token: string) {
  return httpRequest<Project>(`/projects/update/${id}`, "PUT", data, token);
}

export async function deleteProject(id: string, token: string) {
  return httpRequest<void>(`/projects/delete/${id}`, "DELETE", undefined, token);
}
