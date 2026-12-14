import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useCreateIssue } from "../hooks/useCreateIssue";

interface CreateIssueModalProps {
  projectId: string;
}

export function CreateIssueModal({ projectId }: CreateIssueModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const { mutate: createMutate, isPending } = useCreateIssue();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    createMutate(
      {
        projectId,
        data: {
          title,
          description,
          status: "todo",
          priority: "medium",
          assigneeId: null,
        },
      },
      {
        onSuccess: () => {
          setIsOpen(false);
          setTitle("");
          setDescription("");
        },
      },
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button>Add Issue</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create New Issue</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            placeholder="Issue Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <Input
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <Button type="submit" disabled={isPending} className="w-full">
            {isPending ? "Creating..." : "Create Issue"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
