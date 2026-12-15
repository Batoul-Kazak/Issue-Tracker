import apiClient from "@/lib/api/axios";
import type { MockProject } from "@/mocks/data/projects";
import type { CreateProjectFormData } from "../schemas/projectSchema";
import type { TeamMemberWithUser } from "@/mocks/data/projectTeams";

export async function getProjects(search = ""): Promise<MockProject[]> {
  const response = await apiClient.get("/projects", {
    params: search ? { search } : undefined,
  });
  return response.data;
}

export async function createProject(
  createProjectFormData: CreateProjectFormData,
) {
  const response = await apiClient.post("/projects", createProjectFormData);
  return response.data;
}

export async function deleteProject(id: string) {
  const response = await apiClient.delete(`/projects/${id}`);
  return response.data;
}

export async function updateProject(id: string, data: CreateProjectFormData) {
  const response = await apiClient.put(`/projects/${id}`, data);
  return response.data;
}

export async function getProject(id: string): Promise<MockProject> {
  const response = await apiClient.get(`/projects/${id}`);
  return response.data;
}

export async function getProjectTeam(
  projectId: string | undefined,
): Promise<TeamMemberWithUser[]> {
  const response = await apiClient.get(`/projects/${projectId}/team`);
  return response.data;
}
