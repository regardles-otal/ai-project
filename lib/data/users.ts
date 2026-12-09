import { withMockMode } from "@/lib/data/mock-mode";

export type UserRole = "guest" | "member" | "captain" | "moderator";

export type User = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
};

const users: User[] = [
  {
    id: "user-olena",
    name: "Olena K.",
    email: "olena@example.com",
    role: "captain",
  },
  {
    id: "user-andrii",
    name: "andrii_dev",
    email: "andrii@example.com",
    role: "member",
  },
  {
    id: "user-ksenia",
    name: "ksenia.ui",
    email: "ksenia@example.com",
    role: "captain",
  },
  {
    id: "user-moderator",
    name: "Модератор",
    email: "moderator@example.com",
    role: "moderator",
  },
];

export async function findUserByEmail(email: string): Promise<User | null> {
  const normalizedEmail = email.trim().toLowerCase();
  const result = await withMockMode(
    users.filter((user) => user.email.toLowerCase() === normalizedEmail),
  );
  return result[0] ?? null;
}
