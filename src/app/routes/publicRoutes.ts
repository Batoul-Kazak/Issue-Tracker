import { lazy } from "react";
import type { RouteObject } from "react-router-dom";
import { AuthLayout } from "@/layouts";
import { SignupPage } from "@/pages/SignupPage";

const LoginPage = lazy(() =>
  import("@/pages/LoginPage").then((m) => ({ default: m.LoginPage })),
);

export const publicRoutes: RouteObject[] = [
  {
    Component: AuthLayout,
    children: [
      {
        path: "/login",
        Component: LoginPage,
      },
      {
        path: "/signup",
        Component: SignupPage,
      },
    ],
  },
];
