export type UserRole = "guest" | "member" | "captain" | "moderator";

export type User = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
};

// ЗАГЛУШКА: реалізація на кроці 13
export async function findUserByEmail(email: string): Promise<User | null> {
  return null;
}
