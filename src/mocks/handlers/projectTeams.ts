import { http, HttpResponse } from "msw";
import { mockProjectTeams } from "../data/projectTeams";
import { mockUsers } from "../data/users";

export const teamHandlers = [
  http.get("/api/projects/:projectId/team", ({ params }) => {
    const { projectId } = params;
    const teamMembers = mockProjectTeams[projectId as string] || [];

    const fullMembers = teamMembers.map((member) => {
      const user = mockUsers.find((u) => u.id === member.userId);
      return { ...user, role: member.role };
    });

    return HttpResponse.json(fullMembers);
  }),
];
