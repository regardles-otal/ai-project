import type { User } from "@/lib/data/users";
import { db } from "@/lib/data/db/client";

function mapUser(row: {
  id: string;
  name: string;
  email: string;
  role: "user" | "moderator";
}): User {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role === "moderator" ? "moderator" : "member",
  };
}

export async function findUserByEmail(email: string): Promise<User | null> {
  const { data, error } = await db()
    .from("profiles")
    .select("id, name, email, role")
    .eq("email", email.trim().toLowerCase())
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data ? mapUser(data) : null;
}
