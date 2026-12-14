import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createProject } from "../services/projectApi";
import type { CreateProjectFormData } from "../schemas/projectSchema";

export function useCreateProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateProjectFormData) => createProject(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
    },
  });
}
