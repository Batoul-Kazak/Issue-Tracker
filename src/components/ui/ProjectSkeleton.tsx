export function ProjectSkeleton() {
  return (
    <div className="bg-gradient-to-tl from-white/80 to-white dark:from-surface-dark/80 dark:to-surface-dark p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 animate-pulse">
      <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-1/2 mb-4"></div>

      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4 mb-2"></div>

      <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
    </div>
  );
}
