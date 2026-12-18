import type { RouteObject } from "react-router-dom";
import { Navigate } from "react-router-dom"; // 👈 Add this import
import { DashboardLayout } from "@/layouts";
import { ProtectedRoute } from "../../components/ProtectedRoute";
import { DashboardPage, IssuesPage, ProjectsPage } from "./lazyPages";
import ProjectLayout from "@/layouts/ProjectLayout";
import TeamPage from "@/features/projects/pages/TeamPage";
import SettingsPage from "@/features/projects/pages/SettingsPage";
import ProfilePage from "@/features/auth/pages/ProfilePage";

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

      {
        path: "/projects/:projectId",
        Component: ProjectLayout,
        children: [
          {
            index: true, // Redirects /projects/1 to /projects/1/issues automatically
            element: <Navigate to="issues" replace />,
          },
          { path: "issues", Component: IssuesPage },
          { path: "team", Component: TeamPage },
          { path: "settings", Component: SettingsPage },
        ],
      },

      { path: "/issues", Component: IssuesPage },
    ],
  },
  {
    path: "/projects/:projectId",
    Component: ProjectLayout,
    children: [
      { index: true, element: <Navigate to="issues" replace /> },
      { path: "issues", Component: IssuesPage },
    ],
  },
  {
    path: "/profile",
    element: (
      <ProtectedRoute>
        <ProfilePage />
      </ProtectedRoute>
    ),
  },
];
