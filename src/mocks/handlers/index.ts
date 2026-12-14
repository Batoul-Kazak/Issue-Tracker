import { authHandlers } from "./auth";
import { issuesHandlers } from "./issues";
import { projectsHandlers } from "./projects";

export const handlers = [
  ...authHandlers,
  ...projectsHandlers,
  ...issuesHandlers,
];
