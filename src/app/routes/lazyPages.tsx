import { lazy } from "react";

export const DashboardPage = lazy(() =>
  import("@/pages/DashboardPage").then((m) => ({ default: m.DashboardPage })),
);
export const ProjectsPage = lazy(() =>
  import("@/pages/ProjectsPage").then((m) => ({ default: m.ProjectsPage })),
);
export const IssuesPage = lazy(() =>
  import("@/pages/IssuesPage").then((m) => ({ default: m.IssuesPage })),
);
