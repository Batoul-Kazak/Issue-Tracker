import { useRef, useEffect } from "react";
import { Form, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

const InviteSchema = z.object({
  email: z.email("Please enter a valid email address"),
});

type InviteFormData = z.infer<typeof InviteSchema>;

interface InviteMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectId: string;
}

export function InviteMemberModal({
  isOpen,
  onClose,
  projectId,
}: InviteMemberModalProps) {
  const form = useForm<InviteFormData>({
    resolver: zodResolver(InviteSchema),
    defaultValues: {},
  });
  const emailInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) emailInputRef.current?.focus();
  }, [isOpen]);

  function onSubmit(data: InviteFormData) {
    console.log(`Sending invite to ${data.email} for project ${projectId}`);
    form.reset();
    onClose();
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-card rounded-lg shadow-xl w-full max-w-md p-6 border border-border">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-heading font-bold text-foreground">
            Invite Team Member
          </h2>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            ✕
          </button>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="email"
              render={({ field: { ref, ...restField } }) => (
                <FormItem>
                  <FormLabel className="block text-sm font-medium text-foreground mb-1">
                    Email Address
                  </FormLabel>
                  <FormControl>
                    <Input
                      ref={(e) => {
                        ref(e);
                        emailInputRef.current = e;
                      }}
                      placeholder="colleague@company.com"
                      {...restField}
                      className="w-full px-3 py-2 rounded-md border border-input bg-background text-foreground focus:ring-2 focus:ring-ring outline-none"
                    />
                  </FormControl>
                  <FormDescription>
                    The public name of the project
                  </FormDescription>

                  <FormMessage />
                </FormItem>
              )}
            />
          </form>
        </Form>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1">
            Role
          </label>
          <select className="w-full px-3 py-2 rounded-md border border-input bg-background text-foreground focus:ring-2 focus:ring-ring outline-none">
            <option value="developer">Developer</option>
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-muted rounded-md transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 text-sm font-medium text-primary-foreground bg-brand-500 hover:bg-brand-700 rounded-md transition-colors"
          >
            Send Invite
          </button>
        </div>
      </div>
    </div>
  );
}
