import { RouterProvider as RRRouterProvider } from "react-router-dom";
import router from "../routes";
import { AuthContextProvider } from "@/context/AuthContextProvider";

export function RouterProvider() {
  return (
    <AuthContextProvider>
      <RRRouterProvider router={router} />
    </AuthContextProvider>
  );
}
