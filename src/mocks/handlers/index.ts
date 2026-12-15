import { authHandlers } from "./auth";
import { issuesHandlers } from "./issues";
import { projectsHandlers } from "./projects";
import { teamHandlers } from "./projectTeams";

export const handlers = [
  ...authHandlers,
  ...projectsHandlers,
  ...issuesHandlers,
  ...teamHandlers,
];
