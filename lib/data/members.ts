export type TeamRole = "captain" | "member";

export type TeamMember = {
  id: string;
  projectId: string;
  email: string;
  role?: TeamRole;
  name?: string;
  joinedAt?: string;
};

// ЗАГЛУШКА: реалізація на кроці 13
export async function listTeamMembers(
  projectId: string,
): Promise<TeamMember[]> {
  return [];
}

// ЗАГЛУШКА: реалізація на кроці 13
export async function addTeamMember(
  projectId: string,
  email: string,
): Promise<TeamMember> {
  return { id: "", projectId, email };
}

// ЗАГЛУШКА: реалізація на кроці 13
export async function removeTeamMember(
  projectId: string,
  memberId: string,
): Promise<void> {
  return;
}

// ЗАГЛУШКА: реалізація на кроці 13
export async function transferCaptainRole(
  projectId: string,
  newCaptainMemberId: string,
): Promise<void> {
  return;
}
