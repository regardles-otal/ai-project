"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  addTeamMember,
  listTeamMembers,
  removeTeamMember,
  transferCaptainRole,
} from "@/lib/data/members";
import { listActiveProjects } from "@/lib/data/projects";
import { findUserByEmail } from "@/lib/data/users";
import {
  createTask,
  deleteTask,
  updateTask,
  type TaskPriority,
} from "@/lib/data/tasks";

const taskPriorities: TaskPriority[] = ["low", "medium", "high"];

function revalidateProject(projectId: string) {
  revalidatePath("/");
  revalidatePath(`/projects/${projectId}`);
  revalidatePath(`/projects/${projectId}/edit`);
}

export async function createTaskAction(formData: FormData) {
  const projectId = String(formData.get("projectId") ?? "");
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const priority = String(formData.get("priority") ?? "");
  const assigneeId = String(formData.get("assigneeId") ?? "") || null;

  if (!projectId || !title || !taskPriorities.includes(priority as TaskPriority)) {
    throw new Error("Заповніть назву та виберіть пріоритет завдання.");
  }

  await createTask({
    projectId,
    title,
    description,
    priority: priority as TaskPriority,
    assigneeId,
  });
  revalidateProject(projectId);
}

export async function updateTaskAction(formData: FormData) {
  const projectId = String(formData.get("projectId") ?? "");
  const taskId = String(formData.get("taskId") ?? "");
  const title = String(formData.get("title") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const priority = String(formData.get("priority") ?? "");
  const assigneeId = String(formData.get("assigneeId") ?? "") || null;

  if (
    !projectId ||
    !taskId ||
    !title ||
    !taskPriorities.includes(priority as TaskPriority)
  ) {
    throw new Error("Некоректні дані для редагування завдання.");
  }

  const updatedTask = await updateTask(taskId, {
    title,
    description,
    priority: priority as TaskPriority,
    assigneeId,
  });
  if (!updatedTask) throw new Error("Завдання не знайдено.");
  revalidateProject(projectId);
}

export async function deleteTaskAction(formData: FormData) {
  const projectId = String(formData.get("projectId") ?? "");
  const taskId = String(formData.get("taskId") ?? "");
  if (!projectId || !taskId) throw new Error("Некоректні дані завдання.");
  await deleteTask(taskId);
  revalidateProject(projectId);
}

export async function addTeamMemberAction(formData: FormData) {
  const projectId = String(formData.get("projectId") ?? "");
  const email = String(formData.get("email") ?? "").trim();
  if (!projectId || !email) throw new Error("Вкажіть email учасника.");

  const memberErrorPath = `/projects/${projectId}/edit?memberError=`;
  const user = await findUserByEmail(email);
  if (!user) redirect(`${memberErrorPath}unregistered`);

  const currentMembers = await listTeamMembers(projectId);
  if (currentMembers.some((member) => member.userId === user.id)) {
    redirect(`${memberErrorPath}duplicate`);
  }

  const activeProjects = await listActiveProjects();
  const projectMembers = await Promise.all(
    activeProjects.map((project) => listTeamMembers(project.id)),
  );
  const activeMembershipCount = projectMembers.filter((members) =>
    members.some((member) => member.userId === user.id),
  ).length;
  if (activeMembershipCount >= 3) {
    redirect(`${memberErrorPath}limit`);
  }

  await addTeamMember(projectId, email);
  revalidateProject(projectId);
  redirect(`/projects/${projectId}/edit?memberAdded=1`);
}

export async function removeTeamMemberAction(formData: FormData) {
  const projectId = String(formData.get("projectId") ?? "");
  const memberId = String(formData.get("memberId") ?? "");
  if (!projectId || !memberId) throw new Error("Некоректні дані учасника.");
  await removeTeamMember(projectId, memberId);
  revalidateProject(projectId);
}

export async function transferCaptainRoleAction(formData: FormData) {
  const projectId = String(formData.get("projectId") ?? "");
  const memberId = String(formData.get("memberId") ?? "");
  if (!projectId || !memberId) throw new Error("Виберіть нового капітана.");
  await transferCaptainRole(projectId, memberId);
  revalidateProject(projectId);
}
