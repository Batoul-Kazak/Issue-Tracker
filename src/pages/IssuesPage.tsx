import { RequireRole } from "@/components/RequireRole";
import { CreateIssueModal } from "@/features/issues/components/CreateIssueModal";
import { IssueCard } from "@/features/issues/components/IssueCard";
import { useIssues } from "@/features/issues/hooks/useIssues";
import { useProject } from "@/features/projects/hooks/useProject";
import { useParams } from "react-router-dom";

export function IssuesPage() {
  const { projectId } = useParams();
  const { data: project } = useProject(projectId!);
  const { data: issues, isPending } = useIssues(projectId!);

  if (isPending) {
    return (
      <div className="p-8 text-gray-500 dark:text-gray-400">
        Loading issues...
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-heading font-bold text-brand-900 dark:text-brand-100">
          {project?.name} Project Issues
        </h1>

        <RequireRole role="admin">
          <CreateIssueModal projectId={projectId!} />
        </RequireRole>
      </div>

      <div className="space-y-4">
        {issues?.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400 text-center py-10">
            No issues found for this project. Create one to get started!
          </p>
        ) : (
          issues?.map((issue) => <IssueCard key={issue.id} issue={issue} />)
        )}
      </div>
    </div>
  );
}
