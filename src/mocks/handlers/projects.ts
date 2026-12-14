import { http, HttpResponse } from "msw";
import { mockProjects, type MockProject } from "../data/projects";

let projects = [...mockProjects];

const requireAuth = (request: Request) => {
  const authHeader = request.headers.get("Authorization");

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return new HttpResponse(JSON.stringify({ message: "Unauthorized" }), {
      status: 401,
    });
  }
  return null;
};

export const projectsHandlers = [
  http.get("/api/projects", async ({ request }) => {
    const unauthorized = requireAuth(request);
    if (unauthorized) return unauthorized;

    const url = new URL(request.url);
    const search = url.searchParams.get("search") || "";
    const filtered = projects.filter((p) =>
      p.name.toLocaleLowerCase().includes(search.toLocaleLowerCase()),
    );

    return HttpResponse.json(filtered);
  }),

  http.post("/api/projects", async ({ request }) => {
    const unauthorized = requireAuth(request);
    if (unauthorized) return unauthorized;

    const body = (await request.json()) as Omit<
      MockProject,
      "id" | "createdAt"
    >;

    const existing = projects.find((p) => p.key === body.key);

    if (existing) {
      return HttpResponse.json(
        { message: "Project key already exists" },
        { status: 400 },
      );
    }

    const newProject: MockProject = {
      ...body,
      id: String(projects.length + 1),
      createdAt: new Date().toISOString(),
    };

    projects = [...projects, newProject];
    return HttpResponse.json(newProject, { status: 201 });
  }),

  http.delete("/api/projects/:id", ({ params }) => {
    projects = projects.filter((proj) => proj.id !== params.id);
    return HttpResponse.json(
      { message: "Deleted Successfully" },
      { status: 200 },
    );
  }),
  http.put("/api/projects/:id", async ({ params, request }) => {
    const projectId = params.id as string;
    const updatedData = (await request.json()) as Partial<MockProject>;

    const projectIndex = projects.findIndex((p) => p.id === projectId);

    if (projectIndex === -1) {
      return new HttpResponse(
        JSON.stringify({ message: "Project not found!" }),
        { status: 404 },
      );
    }

    projects[projectIndex] = {
      ...projects[projectIndex],
      ...updatedData,
      id: projectId,
    };

    return HttpResponse.json(projects[projectIndex]);
  }),
  http.get("/api/projects/:id", ({ params, request }) => {
    const unauthorized = requireAuth(request);
    if (unauthorized) return unauthorized;

    const project = projects.find((p) => p.id === params.id);
    if (!project) {
      return new HttpResponse(JSON.stringify({ message: "Not found" }), {
        status: 404,
      });
    }
    return HttpResponse.json(project);
  }),
];
