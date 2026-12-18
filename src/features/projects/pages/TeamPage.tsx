import type { TeamMemberWithUser } from "@/mocks/data/projectTeams";
import { useProjectTeam } from "../hooks/useProjectTeam";
import { useParams } from "react-router-dom";
import { ProjectSkeleton } from "@/components/ui/ProjectSkeleton";
import { useState } from "react";
import { RequireRole } from "@/components/RequireRole";
import { Button } from "@/components/ui/button";
import { InviteMemberModal } from "../components/InviteMemberModal";

export default function TeamPage() {
  const { projectId } = useParams();
  const { data: teamProjects, isPending, error } = useProjectTeam(projectId);
  const [isModalOpen, setIsModalOpen] = useState(false);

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

  if (!teamProjects || teamProjects.length === 0) return;

  <div>
    <p>No team members found for this project</p>;
    <RequireRole role="admin">
      <Button>Add Member</Button>
    </RequireRole>
  </div>;

  return (
    <div>
      <RequireRole role="admin">
        <div className="grid md:grid-cols-3 grid-cols-1 gap-2 w-fit">
          <Button
            onClick={() => setIsModalOpen(true)}
            className="cursor-pointer bg-brand-500 text-white rounded-md hover:bg-brand-600"
          >
            Invite Member
          </Button>
          <Button className="cursor-pointer bg-brand-500 text-white rounded-md hover:bg-brand-600">
            Edit
          </Button>
          <Button className="cursor-pointer bg-brand-500 text-white rounded-md hover:bg-brand-600">
            delete
          </Button>
        </div>
      </RequireRole>
      <InviteMemberModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen}
        projectId={projectId || ""}
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        {teamProjects?.map((member: TeamMemberWithUser) => (
          <div className="bg-white dark:bg-surface-dark p-4 rounded-lg border border-gray-200 dark:border-gray-700 flex items-center gap-4">
            <div className="h-10 w-10 rounded-full bg-brand-100 dark:bg-brand-900 flex items-center justify-center text-brand-700 dark:text-brand-100 font-bold">
              {member.name?.slice(0, 1).toUpperCase()}
            </div>
            <div>
              <p className="font-medium text-gray-900 dark:text-gray-100">
                {member.name}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {member.role}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
