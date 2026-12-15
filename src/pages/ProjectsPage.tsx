import { useProjects } from "@/features/projects/hooks/useProjects";
import { ProjectSkeleton } from "@/components/ui/ProjectSkeleton";
import { CreateProjectModal } from "@/features/projects/components/CreateProjectModal";
import { useDeleteProject } from "@/features/projects/hooks/useDeleteProject";
import { Button } from "@/components/ui/button";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { RequireRole } from "@/components/RequireRole";

export function ProjectsPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") || "";
  const { data: projects, isPending, isError, error } = useProjects(search);
  const { mutate: deleteProject } = useDeleteProject();

  if (isPending) {
    return (
      <div className="space-y-4">
        <ProjectSkeleton />
        <ProjectSkeleton />
        <ProjectSkeleton />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-4 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 rounded-lg border border-red-200 dark:border-red-800">
        <h2 className="font-bold">Failed to load projects</h2>
        <p>{error.message || "An unexpected error occurred."}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-heading font-bold text-brand-900 dark:text-brand-100">
          Projects
        </h1>
        <RequireRole role="admin">
          <CreateProjectModal />
        </RequireRole>
      </div>

      <Input
        placeholder="Search Projects..."
        value={search}
        onChange={(e) => setSearchParams({ search: e.target.value })}
        className="max-w-sm w-full"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        {projects
          ? projects?.map((project) => (
              <div
                key={project.id}
                className="bg-gradient-to-tl from-white/80 to-white dark:from-surface-dark/80 dark:to-surface-dark p-4 md:p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-semibold text-brand-900 dark:text-brand-100 truncate pr-2">
                    {project.name}
                  </h3>
                  <span className="bg-gray-100 dark:bg-brand-900 text-gray-600 dark:text-brand-100 text-xs px-2 py-1 rounded shrink-0">
                    {project.key}
                  </span>
                </div>
                <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-2">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigate(`/projects/${project.id}/issues`)}
                  >
                    View Issues
                  </Button>
                  <RequireRole role="admin">
                    <CreateProjectModal project={project} />
                  </RequireRole>
                  <RequireRole role="admin">
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => deleteProject(project.id)}
                    >
                      Delete
                    </Button>
                  </RequireRole>
                </div>
              </div>
            ))
          : "No projects found"}
      </div>
    </div>
  );
}
