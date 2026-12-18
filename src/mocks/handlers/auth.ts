import { http, HttpResponse } from "msw";
import { mockUsers, type MockUser } from "../data/users";

export const authHandlers = [
  http.post("/api/auth/login", async ({ request }) => {
    const body = (await request.json()) as { email: string; password: string };

    const user = mockUsers.find(
      (u) => u.email === body.email && u.password === body.password,
    );

    if (!user) {
      return HttpResponse.json(
        { message: "Invalid Credentials" },
        { status: 401 },
      );
    }

    return HttpResponse.json({
      token: `fake-jwt-token-${user.id}`,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });
  }),

  http.post("/api/auth/register", async ({ request }) => {
    const body = (await request.json()) as {
      name: string;
      email: string;
      password: string;
      age: number;
      gender: "male" | "female";
    };

    const exists = mockUsers.find((u) => u.email === body.email);

    if (exists) {
      return new HttpResponse(
        JSON.stringify({ message: "Email is already in use" }),
        { status: 409 },
      );
    }

    const newUser: MockUser = {
      id: String(mockUsers.length + 1),
      email: body.email,
      password: body.password,
      name: body.name,
      gender: body.gender,
      role: "viewer",
    };

    mockUsers.push(newUser);

    return HttpResponse.json(
      {
        token: `fake-jwt-token-${newUser.id}`,
        user: newUser,
      },
      { status: 201 },
    );
  }),
  http.patch("/api/users/me", async ({ request }) => {
    const body = (await request.json()) as { displayName: string };

    const userIndex = mockUsers.findIndex((u) => u.email === "test@test.com");

    if (userIndex !== -1) {
      mockUsers[userIndex].name = body.displayName;
    }

    return HttpResponse.json({
      id: "1",
      name: body.displayName,
      email: "test@test.com",
      role: "viewer",
    });
  }),
];
