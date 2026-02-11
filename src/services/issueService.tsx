import { httpRequest } from "./httpService";

export type Issue = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  projectId: string;
  status: string;
  priority: string;
  assignedToId: string;
};

export async function getIssues(token: string) {
  return httpRequest<Issue[]>(`/issues/get-all`, "GET", undefined, token);
}

export async function getIssueById(issueId: string, token: string) {
    return httpRequest<Issue[]>(`/issues/get-by-id/${issueId}`, "GET", undefined, token);
}

export async function createIssue(issue: Omit<Issue, "id">, token: string) {
  return httpRequest<Issue>("/issues/create/", "POST", issue, token);
}

export async function updateIssue(id: string, issue: Partial<Issue>, token: string) {
  return httpRequest<Issue>(`/issues/update/${id}`, "PUT", issue, token);
}

export async function deleteIssue(id: string, token: string) {
  return httpRequest<void>(`/issues/delete/${id}`, "DELETE", undefined, token);
}

export async function classifyIssue(title: string, description: string, token: string) {
  return httpRequest<{ tags: string[] }>("/issues/classify-issue", "POST", { title, description }, token);
}
