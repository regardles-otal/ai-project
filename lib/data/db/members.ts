import type { TeamMember } from "@/lib/data/members";
import { db } from "@/lib/data/db/client";

type TeamMemberRow = {
  project_id: string;
  profile_id: string;
  role: "captain" | "member";
  profiles: { name: string; email: string } | null;
};

function mapTeamMember(row: TeamMemberRow): TeamMember {
  return {
    id: row.profile_id,
    projectId: row.project_id,
    userId: row.profile_id,
    email: row.profiles?.email ?? "",
    name: row.profiles?.name,
    role: row.role,
  };
}

export async function listTeamMembers(
  projectId: string,
): Promise<TeamMember[]> {
  const { data, error } = await db()
    .from("team_members")
    .select("project_id, profile_id, role, profiles(name, email)")
    .eq("project_id", projectId);

  if (error) throw new Error(error.message);
  return data.map((row) => mapTeamMember(row as TeamMemberRow));
}

export async function addTeamMember(
  projectId: string,
  email: string,
): Promise<TeamMember> {
  const { data: profile, error: profileError } = await db()
    .from("profiles")
    .select("id")
    .eq("email", email.trim().toLowerCase())
    .maybeSingle();

  if (profileError) throw new Error(profileError.message);
  if (!profile) throw new Error("Користувача не зареєстровано.");

  const { data, error } = await db()
    .from("team_members")
    .insert({ project_id: projectId, profile_id: profile.id })
    .select("project_id, profile_id, role, profiles(name, email)")
    .single();

  if (error) throw new Error(error.message);
  return mapTeamMember(data as TeamMemberRow);
}

export async function removeTeamMember(
  projectId: string,
  memberId: string,
): Promise<void> {
  const { data: membership, error: membershipError } = await db()
    .from("team_members")
    .select("profile_id")
    .eq("project_id", projectId)
    .eq("profile_id", memberId)
    .maybeSingle();

  if (membershipError) throw new Error(membershipError.message);
  if (!membership) throw new Error("Учасника команди не знайдено.");

  const { error: deleteError } = await db()
    .from("team_members")
    .delete()
    .eq("project_id", projectId)
    .eq("profile_id", memberId);
  if (deleteError) throw new Error(deleteError.message);

  const { error: resetStatusError } = await db()
    .from("tasks")
    .update({ status: "todo" })
    .eq("project_id", projectId)
    .eq("assignee_id", memberId)
    .neq("status", "done");
  if (resetStatusError) throw new Error(resetStatusError.message);

  const { error: unassignError } = await db()
    .from("tasks")
    .update({ assignee_id: null })
    .eq("project_id", projectId)
    .eq("assignee_id", memberId);
  if (unassignError) throw new Error(unassignError.message);
}

export async function transferCaptainRole(
  projectId: string,
  newCaptainMemberId: string,
): Promise<void> {
  const { data: membership, error: membershipError } = await db()
    .from("team_members")
    .select("profile_id")
    .eq("project_id", projectId)
    .eq("profile_id", newCaptainMemberId)
    .maybeSingle();

  if (membershipError) throw new Error(membershipError.message);
  if (!membership) throw new Error("Нового капітана команди не знайдено.");

  const { error: demoteError } = await db()
    .from("team_members")
    .update({ role: "member" })
    .eq("project_id", projectId)
    .eq("role", "captain");
  if (demoteError) throw new Error(demoteError.message);

  const { error: promoteError } = await db()
    .from("team_members")
    .update({ role: "captain" })
    .eq("project_id", projectId)
    .eq("profile_id", newCaptainMemberId);
  if (promoteError) throw new Error(promoteError.message);
}
