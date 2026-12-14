export interface MockUser {
  id: string;
  email: string;
  password: string;
  name: string;
  gender: "female" | "male";
  role: "admin" | "developer" | "manager" | "viewer";
}

export const mockUsers: MockUser[] = [
  {
    id: "1",
    email: "admin@test.com",
    password: "Admin123!",
    name: "Admin User",
    gender: "female",
    role: "admin",
  },
  {
    id: "2",
    email: "dev@test.com",
    password: "Dev123!",
    name: "Developer User",
    gender: "male",
    role: "developer",
  },
  {
    id: "3",
    email: "manager@test.com",
    password: "Manager123!",
    name: "Project Manager",
    gender: "male",
    role: "manager",
  },
  {
    id: "4",
    email: "viewer@test.com",
    password: "Viewer123!",
    name: "Stakeholder Viewer",
    gender: "female",
    role: "viewer",
  },
];
