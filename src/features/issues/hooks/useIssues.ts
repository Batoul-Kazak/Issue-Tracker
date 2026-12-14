import { useQuery } from "@tanstack/react-query";
import { getIssues } from "../services/issueApi";

export function useIssues(projectId: string) {
  return useQuery({
    queryKey: ["issues", projectId],
    queryFn: () => getIssues(projectId),
    enabled: !!projectId,
  });
}
