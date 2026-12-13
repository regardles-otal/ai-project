import type { TeamMember } from "@/lib/data/members";

// ЗАГЛУШКА: реалізація на кроці 13.
export async function listTeamMembers(
  projectId: string,
): Promise<TeamMember[]> {
  void projectId;
  return [];
}

// ЗАГЛУШКА: реалізація на кроці 13.
export async function addTeamMember(
  projectId: string,
  email: string,
): Promise<TeamMember> {
  return { id: "", projectId, email };
}

// ЗАГЛУШКА: реалізація на кроці 13.
export async function removeTeamMember(
  projectId: string,
  memberId: string,
): Promise<void> {
  void projectId;
  void memberId;
  return;
}

// ЗАГЛУШКА: реалізація на кроці 13.
export async function transferCaptainRole(
  projectId: string,
  newCaptainMemberId: string,
): Promise<void> {
  void projectId;
  void newCaptainMemberId;
  return;
}
