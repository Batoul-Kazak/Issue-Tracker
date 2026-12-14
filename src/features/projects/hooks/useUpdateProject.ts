import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { CreateProjectFormData } from "../schemas/projectSchema";
import { toast } from "sonner";
import { updateProject } from "../services/projectApi";

export function useUpdateProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: CreateProjectFormData }) =>
      updateProject(id, data),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      toast.success("Project updated Successfully");
    },
    onError: () => {
      toast.error("Failed to update project");
    },
  });
}
