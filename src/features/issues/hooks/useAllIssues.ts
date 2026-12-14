import { useQuery } from "@tanstack/react-query";
import type { MockIssue } from "@/mocks/data/issues";
import apiClient from "@/lib/api/axios";

export const useAllIssues = () => {
  return useQuery<MockIssue[]>({
    queryKey: ["all-issues"],
    queryFn: async () => {
      const { data } = await apiClient.get("/issues");
      return data;
    },
  });
};
