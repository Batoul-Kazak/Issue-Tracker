import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ProjectForm } from "./ProjectForm";
import { useState } from "react";
import type { MockProject } from "@/mocks/data/projects";
import { Button } from "@/components/ui/button";

export function CreateProjectModal({ project }: { project?: MockProject }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button>{project ? "Edit" : "Create Project"}</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            {project ? "Edit Project" : "Create New Project"}
          </DialogTitle>
          <DialogDescription>
            {project
              ? "Update the project details."
              : "Add a new project to your workspace."}
          </DialogDescription>
        </DialogHeader>
        <ProjectForm project={project} onClose={() => setIsOpen(false)} />
      </DialogContent>
    </Dialog>
  );
}
