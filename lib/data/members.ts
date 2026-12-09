import { findUserByEmail } from "@/lib/data/users";
import { listActiveProjects } from "@/lib/data/projects";
import {
  listTasksByProject,
  updateTask,
  updateTaskStatus,
} from "@/lib/data/tasks";
import { withMockMode } from "@/lib/data/mock-mode";

export type TeamRole = "captain" | "member";

export type TeamMember = {
  id: string;
  projectId: string;
  userId?: string;
  email: string;
  role?: TeamRole;
  name?: string;
  joinedAt?: string;
};

const teamMembers: TeamMember[] = [
  {
    id: "member-ecopulse-olena",
    projectId: "ecopulse",
    userId: "user-olena",
    email: "olena@example.com",
    name: "Olena K.",
    role: "captain",
    joinedAt: "2026-12-01T10:00:00Z",
  },
  {
    id: "member-ecopulse-andrii",
    projectId: "ecopulse",
    userId: "user-andrii",
    email: "andrii@example.com",
    name: "andrii_dev",
    role: "member",
    joinedAt: "2026-12-02T10:00:00Z",
  },
  {
    id: "member-campusnav-ksenia",
    projectId: "campusnav",
    userId: "user-ksenia",
    email: "ksenia@example.com",
    name: "ksenia.ui",
    role: "captain",
    joinedAt: "2026-12-03T10:00:00Z",
  },
  {
    id: "member-studysync-andrii",
    projectId: "studysync",
    userId: "user-andrii",
    email: "andrii@example.com",
    name: "andrii_dev",
    role: "captain",
    joinedAt: "2026-12-04T10:00:00Z",
  },
];

let nextMemberId = 1;

export async function listTeamMembers(
  projectId: string,
): Promise<TeamMember[]> {
  return await withMockMode(
    teamMembers.filter((member) => member.projectId === projectId),
  );
}

export async function addTeamMember(
  projectId: string,
  email: string,
): Promise<TeamMember> {
  const normalizedEmail = email.trim().toLowerCase();
  const user = await findUserByEmail(normalizedEmail);
  if (!user) {
    throw new Error("Користувача не зареєстровано.");
  }
  if (teamMembers.some(
    (member) =>
      member.projectId === projectId && member.userId === user.id,
  )) {
    throw new Error("Уже в команді.");
  }

  const activeProjects = await listActiveProjects();
  const activeMemberships = teamMembers.filter(
    (member) =>
      member.userId === user.id &&
      activeProjects.some((project) => project.id === member.projectId),
  ).length;
  if (activeMemberships >= 3) {
    throw new Error("Досягнуто ліміту активних проєктів.");
  }

  const member: TeamMember = {
    id: `member-${nextMemberId++}`,
    projectId,
    userId: user.id,
    email: user.email,
    name: user.name,
    role: "member",
    joinedAt: new Date().toISOString(),
  };
  teamMembers.push(member);
  return { ...member };
}

export async function removeTeamMember(
  projectId: string,
  memberId: string,
): Promise<void> {
  const index = teamMembers.findIndex(
    (member) => member.projectId === projectId && member.id === memberId,
  );
  if (index === -1) {
    throw new Error("Учасника команди не знайдено.");
  }

  const [member] = teamMembers.splice(index, 1);
  const assignedTasks = await listTasksByProject(projectId);
  for (const task of assignedTasks) {
    if (task.assigneeId !== member.userId) continue;
    await updateTask(task.id, { assigneeId: null });
    if (task.status !== "done") {
      await updateTaskStatus(task.id, "todo");
    }
  }
}

export async function transferCaptainRole(
  projectId: string,
  newCaptainMemberId: string,
): Promise<void> {
  const newCaptain = teamMembers.find(
    (member) =>
      member.projectId === projectId && member.id === newCaptainMemberId,
  );
  if (!newCaptain) {
    throw new Error("Нового капітана команди не знайдено.");
  }

  for (const member of teamMembers) {
    if (member.projectId === projectId) {
      member.role = member.id === newCaptainMemberId ? "captain" : "member";
    }
  }
}
