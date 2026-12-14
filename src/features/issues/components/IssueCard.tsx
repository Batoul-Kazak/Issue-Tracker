import type { MockIssue, IssueStatus } from "@/mocks/data/issues";
import { useDeleteIssue } from "../hooks/useDeleteIssue";
import { Button } from "@/components/ui/button";
import { useUpdateIssue } from "../hooks/useUpdateIssues";
import { useAuth } from "@/context/auth-context";

interface IssueCardProps {
  issue: MockIssue;
}

export function IssueCard({ issue }: IssueCardProps) {
  const { mutate: deleteMutate } = useDeleteIssue();
  const { mutate: updateMutate } = useUpdateIssue();
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateMutate({
      id: issue.id,
      data: { status: e.target.value as IssueStatus },
    });
  };

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this issue?")) {
      deleteMutate({ id: issue.id });
    }
  };

  const getPriorityColor = (priority: string) => {
    if (priority === "high")
      return "bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-400";
    if (priority === "medium")
      return "bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-400";
    return "bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400";
  };

  const getStatusColor = (status: string) => {
    if (status === "done")
      return "bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400";
    if (status === "in_progress")
      return "bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-400";
    return "bg-blue-100 dark:bg-brand-900/20 text-blue-800 dark:text-brand-100";
  };

  return (
    <div className="bg-gradient-to-tl from-white/80 to-white dark:from-surface-dark/80 dark:to-surface-dark p-4 md:p-5 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow">
      <div className="flex flex-col sm:flex-row justify-between items-start gap-2 mb-3">
        <h3 className="text-heading font-semibold text-brand-900 dark:text-brand-100">
          {issue.title}
        </h3>
        <span
          className={`text-xs px-2 py-1 rounded font-medium ${getPriorityColor(issue.priority)}`}
        >
          {issue.priority}
        </span>
      </div>

      <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
        {issue.description}
      </p>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs text-gray-500 dark:text-gray-400">
        <span>Created: {new Date(issue.createdAt).toLocaleDateString()}</span>

        <div className="flex gap-2 items-center w-full sm:w-auto">
          {isAdmin ? (
            <>
              <select
                value={issue.status}
                onChange={handleStatusChange}
                className="border rounded px-2 py-1 text-sm bg-gradient-to-tl from-white/80 to-white dark:from-surface-dark/80 dark:to-surface-dark text-gray-700 dark:text-brand-100 dark:border-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-500 flex-1 sm:flex-none"
              >
                <option value="todo">To Do</option>
                <option value="in_progress">In Progress</option>
                <option value="done">Done</option>
              </select>

              <Button variant="destructive" size="sm" onClick={handleDelete}>
                Delete
              </Button>
            </>
          ) : (
            <span
              className={`text-xs px-2 py-1 rounded font-medium ${getStatusColor(issue.status)}`}
            >
              {issue.status.replace("_", " ")}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
