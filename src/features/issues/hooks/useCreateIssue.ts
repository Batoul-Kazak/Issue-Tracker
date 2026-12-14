import type { MockIssue } from "@/mocks/data/issues";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createIssue } from "../services/issueApi";
import { toast } from "sonner";

export function useCreateIssue() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      projectId,
      data,
    }: {
      projectId: string;
      data: Partial<MockIssue>;
    }) => createIssue(projectId, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["issues", variables.projectId],
      });
      toast.success("Issue created successfully");
    },
    onError: () => {
      toast.error("Failed to create issue");
    },
  });
}
