import type { MockUser } from "./users";

export interface MockProjectTeamMember {
  userId: string;
  role: "owner" | "admin" | "developer" | "viewer";
}

export type TeamMemberWithUser = MockProjectTeamMember & MockUser;

export const mockProjectTeams: Record<string, MockProjectTeamMember[]> = {
  "1": [
    { userId: "1", role: "owner" },
    { userId: "2", role: "developer" },
    { userId: "3", role: "viewer" },
  ],
  "2": [
    { userId: "2", role: "owner" },
    { userId: "3", role: "developer" },
  ],
  "3": [
    { userId: "1", role: "owner" },
    { userId: "4", role: "admin" },
    { userId: "5", role: "developer" },
  ],
  "4": [
    { userId: "3", role: "owner" },
    { userId: "1", role: "developer" },
  ],
  "5": [
    { userId: "2", role: "owner" },
    { userId: "4", role: "developer" },
    { userId: "5", role: "viewer" },
  ],
  "6": [
    { userId: "4", role: "owner" },
    { userId: "1", role: "admin" },
  ],
  "7": [
    { userId: "5", role: "owner" },
    { userId: "2", role: "developer" },
    { userId: "3", role: "developer" },
  ],
  "8": [
    { userId: "1", role: "owner" },
    { userId: "3", role: "viewer" },
  ],
  "9": [
    { userId: "2", role: "owner" },
    { userId: "4", role: "admin" },
    { userId: "5", role: "developer" },
  ],
  "10": [
    { userId: "3", role: "owner" },
    { userId: "1", role: "developer" },
  ],
  "11": [
    { userId: "4", role: "owner" },
    { userId: "2", role: "viewer" },
  ],
  "12": [
    { userId: "5", role: "owner" },
    { userId: "1", role: "admin" },
    { userId: "3", role: "developer" },
  ],
  "13": [
    { userId: "1", role: "owner" },
    { userId: "4", role: "developer" },
  ],
  "14": [
    { userId: "2", role: "owner" },
    { userId: "5", role: "developer" },
  ],
  "15": [
    { userId: "3", role: "owner" },
    { userId: "1", role: "admin" },
    { userId: "2", role: "developer" },
  ],
  "16": [
    { userId: "4", role: "owner" },
    { userId: "5", role: "viewer" },
  ],
  "17": [
    { userId: "5", role: "owner" },
    { userId: "1", role: "developer" },
  ],
  "18": [
    { userId: "1", role: "owner" },
    { userId: "2", role: "admin" },
    { userId: "3", role: "developer" },
  ],
  "19": [
    { userId: "2", role: "owner" },
    { userId: "4", role: "developer" },
  ],
  "20": [
    { userId: "3", role: "owner" },
    { userId: "5", role: "viewer" },
  ],
  "21": [
    { userId: "4", role: "owner" },
    { userId: "1", role: "developer" },
  ],
  "22": [
    { userId: "5", role: "owner" },
    { userId: "2", role: "admin" },
    { userId: "3", role: "developer" },
  ],
  "23": [
    { userId: "1", role: "owner" },
    { userId: "4", role: "developer" },
  ],
  "24": [
    { userId: "2", role: "owner" },
    { userId: "5", role: "viewer" },
  ],
  "25": [
    { userId: "3", role: "owner" },
    { userId: "1", role: "admin" },
  ],
  "26": [
    { userId: "4", role: "owner" },
    { userId: "2", role: "developer" },
    { userId: "5", role: "developer" },
  ],
  "27": [
    { userId: "5", role: "owner" },
    { userId: "3", role: "viewer" },
  ],
  "28": [
    { userId: "1", role: "owner" },
    { userId: "4", role: "admin" },
    { userId: "2", role: "developer" },
  ],
  "29": [
    { userId: "2", role: "owner" },
    { userId: "5", role: "developer" },
  ],
  "30": [
    { userId: "3", role: "owner" },
    { userId: "1", role: "developer" },
  ],
};
