import { useQuery } from "@tanstack/react-query";
import { getProjects } from "../services/projectApi";

export function useProjects(search = "") {
  return useQuery({
    queryKey: ["projects", search],
    queryFn: () => getProjects(search),
  });
}
