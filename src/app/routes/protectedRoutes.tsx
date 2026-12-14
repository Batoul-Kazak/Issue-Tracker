import type { RouteObject } from "react-router-dom";
import { DashboardLayout } from "@/layouts";
import { ProtectedRoute } from "../../components/ProtectedRoute";
import { DashboardPage, IssuesPage, ProjectsPage } from "./lazyPages";

export const protectedRoutes: RouteObject[] = [
  {
    element: (
      <ProtectedRoute>
        <DashboardLayout />
      </ProtectedRoute>
    ),
    children: [
      { path: "/", Component: DashboardPage },
      { path: "/projects", Component: ProjectsPage },
      { path: "/projects/:projectId/issues", Component: IssuesPage },
      { path: "/issues", Component: IssuesPage },
    ],
  },
];
