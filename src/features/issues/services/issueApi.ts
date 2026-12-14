import apiClient from "@/lib/api/axios";
import type { MockIssue } from "@/mocks/data/issues";

export async function getIssues(projectId: string): Promise<MockIssue[]> {
  const response = await apiClient.get(`/projects/${projectId}/issues`);
  return response.data;
}

export async function createIssue(
  projectId: string,
  data: Partial<MockIssue>,
): Promise<MockIssue> {
  const response = await apiClient.post(`/projects/${projectId}/issues`, data);
  return response.data;
}

export async function updateIssue(
  id: string,
  data: Partial<MockIssue>,
): Promise<MockIssue[]> {
  const response = await apiClient.put(`/issues/${id}`, data);
  return response.data;
}

export async function deleteIssue(id: string): Promise<{ message: string }> {
  const response = await apiClient.delete(`/issues/${id}`);
  return response.data;
}
