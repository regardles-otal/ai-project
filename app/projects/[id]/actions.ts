"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createComplaint } from "@/lib/data/complaints";
import { getProjectById } from "@/lib/data/projects";
import { updateTaskStatus, type TaskStatus } from "@/lib/data/tasks";

const taskStatuses: TaskStatus[] = ["todo", "in_progress", "done"];

export async function changeTaskStatusAction(formData: FormData) {
  const taskId = String(formData.get("taskId") ?? "");
  const projectId = String(formData.get("projectId") ?? "");
  const status = String(formData.get("status") ?? "");

  if (!taskId || !projectId || !taskStatuses.includes(status as TaskStatus)) {
    throw new Error("Некоректні дані для зміни статусу завдання.");
  }
  const updatedTask = await updateTaskStatus(taskId, status as TaskStatus);
  if (!updatedTask) {
    throw new Error("Завдання не знайдено.");
  }

  revalidatePath("/");
  revalidatePath(`/projects/${projectId}`);
  revalidatePath(`/projects/${projectId}/edit`);
}

export async function submitComplaintAction(formData: FormData) {
  const projectId = String(formData.get("projectId") ?? "");
  const reason = String(formData.get("reason") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();

  if (!projectId || !reason || !description) {
    throw new Error("Заповніть причину та опис скарги.");
  }
  const project = await getProjectById(projectId);
  if (!project) {
    throw new Error("Проєкт не знайдено.");
  }

  await createComplaint({ projectId, reason, description });
  revalidatePath("/moderation");
  redirect(`/projects/${projectId}?reported=1`);
}
