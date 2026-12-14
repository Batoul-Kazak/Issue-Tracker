import { useAllIssues } from "@/features/issues/hooks/useAllIssues";
import { useProjects } from "@/features/projects/hooks/useProjects";

export function DashboardPage() {
  const { data: projects } = useProjects();
  const { data: issues } = useAllIssues();
  const totalProjects = projects?.length || 0;
  const totalIssues = issues?.length || 0;

  return (
    <div className="space-y-6">
      <h1 className="text-heading font-bold text-brand-900 dark:text-brand-100">
        Dashboard Overview
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        <div className="bg-gradient-to-tl from-white/80 to-white dark:from-surface-dark/80 dark:to-surface-dark p-4 md:p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
            Total Projects
          </h3>
          <p className="text-display font-bold text-brand-900 dark:text-brand-100 mt-2">
            {totalProjects}
          </p>
        </div>

        <div className="bg-gradient-to-tl from-white/80 to-white dark:from-surface-dark/80 dark:to-surface-dark p-4 md:p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
            Total Issues
          </h3>
          <p className="text-display font-bold text-brand-500 mt-2">
            {totalIssues}
          </p>
        </div>

        <div className="bg-gradient-to-tl from-white/80 to-white dark:from-surface-dark/80 dark:to-surface-dark p-4 md:p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
            System Status
          </h3>
          <p className="text-heading font-bold text-green-600 dark:text-green-400 mt-2">
            Operational
          </p>
        </div>
      </div>

      <div className="bg-gradient-to-tl from-white/80 to-white dark:from-surface-dark/80 dark:to-surface-dark p-4 md:p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <h2 className="text-heading font-semibold text-brand-900 dark:text-brand-100 mb-4">
          Welcome to the Issue Tracker
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          Select a project from the sidebar or the Projects page to view and
          manage your team's issues.
        </p>
      </div>
    </div>
  );
}
