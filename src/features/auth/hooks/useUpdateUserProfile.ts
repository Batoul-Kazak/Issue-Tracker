import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { ProfileFormData } from "../schemas/profileSchema";
import { updateUserProfileApi } from "../services/authApi";
import { useAuth } from "@/context/auth-context";
import { toast } from "sonner";

export function useUpdateUserProfile() {
  const { updateUser } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: ProfileFormData) => updateUserProfileApi(data),
    onSuccess: (data) => {
      updateUser(data.name);

      queryClient.invalidateQueries({ queryKey: ["user"] });

      toast.success("profile updated successfully");
    },
    onError: () => toast.error("Failed to update profile. Please try again."),
  });
}
