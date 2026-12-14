import { zodResolver } from "@hookform/resolvers/zod";

import { useForm } from "react-hook-form";
import {
  CreateProjectSchema,
  type CreateProjectFormData,
} from "../schemas/projectSchema";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useCreateProject } from "../hooks/useCreateProject";
import { toast } from "sonner";
import type { MockProject } from "@/mocks/data/projects";
import { useUpdateProject } from "../hooks/useUpdateProject";

export function ProjectForm({
  onClose,
  project,
}: {
  onClose: () => void;
  project?: MockProject;
}) {
  const { mutate: createMutate, isPending: isCreating } = useCreateProject();
  const { mutate: updateMutate, isPending: isUpdating } = useUpdateProject();

  const isPending = isCreating || isUpdating;
  const isEditMode = !!project;

  const form = useForm<CreateProjectFormData>({
    resolver: zodResolver(CreateProjectSchema),
    defaultValues: isEditMode
      ? {
          name: project.name,
          key: project.key,
          description: project.description,
        }
      : {
          name: "",
          key: "",
          description: "",
        },
  });
  function onSubmit(data: CreateProjectFormData) {
    if (isEditMode && project) {
      updateMutate(
        { id: project.id, data },
        {
          onSuccess: () => {
            form.reset();
            onClose();
          },
          onError: () => {
            toast.error("Failed to update project");
          },
        },
      );
    } else {
      createMutate(data, {
        onSuccess: () => {
          toast.success("Project created successfully");
          form.reset();
          onClose();
        },
        onError: () => {
          toast.error("Failed to create project. Please try again!");
        },
      });
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Project Name</FormLabel>
              <FormControl>
                <Input placeholder="e.g. Task Manager" {...field} />
              </FormControl>
              <FormDescription>The public name of the project</FormDescription>

              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="key"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Project Key</FormLabel>
              <FormControl>
                <Input placeholder="e.g. TM" {...field} />
              </FormControl>
              <FormDescription>
                A short code (2-5) used for issue tracking.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Input
                  placeholder="e.g. A tool to manage daily tasks."
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit" disabled={isPending}>
          {isPending
            ? "Processing..."
            : isEditMode
              ? "Update Project"
              : "Create Project"}
        </Button>
      </form>
    </Form>
  );
}
