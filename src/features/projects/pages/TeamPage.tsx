import type { TeamMemberWithUser } from "@/mocks/data/projectTeams";
import { useProjectTeam } from "../hooks/useProjectTeam";
import { useParams } from "react-router-dom";
import { ProjectSkeleton } from "@/components/ui/ProjectSkeleton";

export default function TeamPage() {
  const { projectId } = useParams();
  const { data: teamProjects, isPending, error } = useProjectTeam(projectId);

  if (isPending)
    return (
      <div>
        <ProjectSkeleton />
        <ProjectSkeleton />
        <ProjectSkeleton />
      </div>
    );

  if (error) return;
  <p>Failed to load team.</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
      {teamProjects
        ? teamProjects?.map((teamProject: TeamMemberWithUser) => (
            <div className="bg-white dark:bg-surface-dark p-4 rounded-lg border border-gray-200 dark:border-gray-700 flex items-center gap-4">
              <div className="h-10 w-10 rounded-full bg-brand-100 dark:bg-brand-900 flex items-center justify-center text-brand-700 dark:text-brand-100 font-bold">
                {teamProject.name?.slice(0, 1).toUpperCase()}
              </div>
              <div>
                <p className="font-medium text-gray-900 dark:text-gray-100">
                  {teamProject.name}
                </p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {teamProject.role}
                </p>
              </div>
            </div>
          ))
        : "No team members found"}
    </div>
  );
}
