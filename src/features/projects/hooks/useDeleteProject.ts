import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteProject } from "../services/projectApi";
import { toast } from "sonner";
import type { MockProject } from "@/mocks/data/projects";

export function useDeleteProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteProject(id),

    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ["projects"] });

      const previousProjects = queryClient.getQueryData(["projects"]);

      queryClient.setQueryData<MockProject[]>(["projects"], (old) => {
        if (!old) return [];
        return old.filter((project) => project.id !== id);
      });

      return { previousProjects };
    },

    onError: (err, id, context) => {
      queryClient.setQueryData(["projects"], context?.previousProjects);
      toast.error("Failed to delete project. Changes reverted.");
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
    },
  });
}
