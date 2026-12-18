// import { http, HttpResponse } from "msw";
// import { mockIssues, type MockIssue } from "../data/issues";

// let issues = [...mockIssues];

// const requireAuth = (request: Request) => {
//   const authHeader = request.headers.get("Authorization");
//   if (!authHeader || !authHeader.startsWith("Bearer ")) {
//     return new HttpResponse(JSON.stringify({ message: "Unauthorized" }), {
//       status: 401,
//     });
//   }
//   return null;
// };

// export const issuesHandlers = [
//   http.get("/api/projects/:projectId/issues", ({ params, request }) => {
//     const unauthorized = requireAuth(request);
//     if (unauthorized) return unauthorized;

//     const { projectId } = params;
//     const projectIssues = issues.filter(
//       (issue) => issue.projectId === projectId,
//     );
//     return HttpResponse.json(projectIssues);
//   }),

//   http.post("/api/projects/:projectId/issues", async ({ params, request }) => {
//     const unauthorized = requireAuth(request);
//     if (unauthorized) return unauthorized;

//     const { projectId } = params;
//     const body = (await request.json()) as Omit<
//       MockIssue,
//       "id" | "projectId" | "createdAt" | "updatedAt"
//     >;
//     const now = new Date().toISOString();

//     const newIssue: MockIssue = {
//       ...body,
//       id: String(issues.length + 1),
//       projectId: projectId as string,
//       createdAt: now,
//       dueDate: now,
//       assigneeId: body.assigneeId || null,
//     };

//     issues = [...issues, newIssue];
//     return HttpResponse.json(newIssue, { status: 201 });
//   }),

//   http.put("/api/issues/:id", async ({ params, request }) => {
//     const unauthorized = requireAuth(request);
//     if (unauthorized) return unauthorized;

//     const issueId = params.id as string;
//     const updatedData = (await request.json()) as Partial<MockIssue>;
//     const issueIndex = issues.findIndex((i) => i.id === issueId);

//     if (issueIndex === -1) {
//       return new HttpResponse(JSON.stringify({ message: "Issue not found" }), {
//         status: 404,
//       });
//     }

//     issues[issueIndex] = {
//       ...issues[issueIndex],
//       ...updatedData,
//       id: issueId,
//       dueDate: new Date().toISOString(),
//     };
//     return HttpResponse.json(issues[issueIndex]);
//   }),

//   http.delete("/api/issues/:id", ({ params, request }) => {
//     const unauthorized = requireAuth(request);
//     if (unauthorized) return unauthorized;

//     const issueId = params.id as string;
//     issues = issues.filter((i) => i.id !== issueId);
//     return HttpResponse.json({ message: "Deleted successfully" });
//   }),
//   http.get("/api/issues", () => {
//     return HttpResponse.json(mockIssues);
//   }),
// ];

import { http, HttpResponse } from "msw";
import { mockIssues, type MockIssue } from "../data/issues";

let issues = [...mockIssues];

const requireAuth = (request: Request) => {
  const authHeader = request.headers.get("Authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return new HttpResponse(JSON.stringify({ message: "Unauthorized" }), {
      status: 401,
    });
  }
  return null;
};

export const issuesHandlers = [
  http.get("/api/projects/:projectId/issues", ({ params, request }) => {
    const unauthorized = requireAuth(request);
    if (unauthorized) return unauthorized;

    const { projectId } = params;
    const projectIssues = issues.filter(
      (issue) => issue.projectId === projectId,
    );
    return HttpResponse.json(projectIssues);
  }),

  http.post("/api/projects/:projectId/issues", async ({ params, request }) => {
    const unauthorized = requireAuth(request);
    if (unauthorized) return unauthorized;

    const { projectId } = params;
    const body = (await request.json()) as Omit<
      MockIssue,
      "id" | "projectId" | "createdAt" | "updatedAt"
    >;
    const now = new Date().toISOString();

    const newIssue: MockIssue = {
      ...body,
      id: String(issues.length + 1),
      projectId: projectId as string,
      createdAt: now,
      updatedAt: now,
      dueDate: body.dueDate || null,
      assigneeId: body.assigneeId || null,
    };

    issues = [...issues, newIssue];
    return HttpResponse.json(newIssue, { status: 201 });
  }),

  http.put("/api/issues/:id", async ({ params, request }) => {
    const unauthorized = requireAuth(request);
    if (unauthorized) return unauthorized;

    const issueId = params.id as string;
    const updatedData = (await request.json()) as Partial<MockIssue>;
    const issueIndex = issues.findIndex((i) => i.id === issueId);

    if (issueIndex === -1) {
      return new HttpResponse(JSON.stringify({ message: "Issue not found" }), {
        status: 404,
      });
    }

    issues[issueIndex] = {
      ...issues[issueIndex],
      ...updatedData,
      id: issueId,
      updatedAt: new Date().toISOString(),
    };

    return HttpResponse.json(issues[issueIndex]);
  }),

  http.delete("/api/issues/:id", ({ params, request }) => {
    const unauthorized = requireAuth(request);
    if (unauthorized) return unauthorized;

    const issueId = params.id as string;
    issues = issues.filter((i) => i.id !== issueId);
    return HttpResponse.json({ message: "Deleted successfully" });
  }),

  http.get("/api/issues", () => {
    return HttpResponse.json(mockIssues);
  }),
];
