import { createBrowserRouter } from "react-router-dom";
import { publicRoutes } from "./publicRoutes";
import { protectedRoutes } from "./protectedRoutes";

const router = createBrowserRouter([...protectedRoutes, ...publicRoutes]);

export default router;
