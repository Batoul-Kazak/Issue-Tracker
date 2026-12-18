import { useIssues } from "@/features/issues/hooks/useIssues";
import { useProjects } from "@/features/projects/hooks/useProjects";
import { cn } from "cn";
import { useMemo } from "react";
import { NavLink, Outlet, useParams } from "react-router-dom";

const tabs = [
  { name: "Issues", path: "issues" },
  { name: "Team", path: "team" },
  { name: "Settings", path: "settings" },
];

export default function ProjectLayout() {
  const { projectId } = useParams<{ projectId: string }>();
  const { data: projects } = useProjects();
  const { data: issues } = useIssues(projectId || "");

  const project = projects?.find((p) => p.id === projectId);

  const projectHealth = useMemo(() => {
    const projectIssues = issues?.filter((issue_) => issue_.id === projectId);
    const hasOverdue = projectIssues?.filter((issue_) => {
      if (issue_.status === "done" || !issue_.dueDate) return false;
      return new Date(issue_.dueDate) < new Date();
    });
    return hasOverdue ? "At Risk" : "On Track";
  }, [issues, projectId]);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <h1 className="text-heading font-bold text-foreground">
            {project?.name}
          </h1>
          <span
            className={`px-2 py-1 text-xs font-medium rounded-full border ${
              projectHealth === "At Risk"
                ? "bg-destructive/10 text-destructive border-destructive/20"
                : "bg-brand-100 text-brand-700 border-brand-100 dark:bg-brand-900 dark:text-brand-100"
            }`}
          >
            {projectHealth}
          </span>
        </div>
        <p className="text-sm text-muted-foreground">{project?.description}</p>
      </div>

      <div className="border-b border-border">
        <nav className="flex gap-6">
          {tabs.map((tab) => (
            <NavLink
              key={tab.name}
              to={tab.path}
              end={tab.path === "issues"}
              className={({ isActive }) =>
                cn(
                  "pb-3 text-sm font-medium transition-colors border-b-2",
                  isActive
                    ? "border-brand-500 text-brand-900 dark:text-brand-100"
                    : "border-transparent text-muted-foreground hover:text-foreground hover:border-muted",
                )
              }
            >
              {tab.name}
            </NavLink>
          ))}
        </nav>
      </div>

      <Outlet />
    </div>
  );
}
