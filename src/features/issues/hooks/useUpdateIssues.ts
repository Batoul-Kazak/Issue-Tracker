import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import type { MockIssue } from "@/mocks/data/issues";
import { updateIssue } from "../services/issueApi";

export function useUpdateIssue() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<MockIssue> }) =>
      updateIssue(id, data),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["issues"] });
      toast.success("Issue updated Successfully");
    },
    onError: () => {
      toast.error("Failed to update issue");
    },
  });
}
