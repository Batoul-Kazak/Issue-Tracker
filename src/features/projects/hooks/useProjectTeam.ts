import { useQuery } from "@tanstack/react-query";
import { getProjectTeam } from "../services/projectApi";

export function useProjectTeam(projectId: string | undefined) {
  return useQuery({
    queryKey: ["team", projectId],
    queryFn: () => getProjectTeam(projectId),
    enabled: !!projectId,
  });
}
