import type {
  CreateTaskInput,
  Task,
  TaskStatus,
  UpdateTaskInput,
} from "@/lib/data/tasks";
import { db } from "@/lib/data/db/client";

function mapTask(row: {
  id: string;
  project_id: string;
  assignee_id: string | null;
  title: string;
  description: string | null;
  priority: "low" | "medium" | "high";
  status: TaskStatus;
}): Task {
  return {
    id: row.id,
    projectId: row.project_id,
    assigneeId: row.assignee_id,
    title: row.title,
    description: row.description ?? "",
    priority: row.priority,
    status: row.status,
  };
}

export async function listTasksByProject(projectId: string): Promise<Task[]> {
  const { data, error } = await db()
    .from("tasks")
    .select("id, project_id, assignee_id, title, description, priority, status")
    .eq("project_id", projectId);

  if (error) throw new Error(error.message);
  return data.map(mapTask);
}

export async function createTask(input: CreateTaskInput): Promise<Task> {
  const { data, error } = await db()
    .from("tasks")
    .insert({
      project_id: input.projectId,
      assignee_id: input.assigneeId ?? null,
      title: input.title,
      description: input.description,
      priority: input.priority,
      status: input.status ?? "todo",
    })
    .select("id, project_id, assignee_id, title, description, priority, status")
    .single();

  if (error) throw new Error(error.message);
  return mapTask(data);
}

export async function updateTaskStatus(
  taskId: string,
  status: TaskStatus,
): Promise<Task | null> {
  const { data, error } = await db()
    .from("tasks")
    .update({ status })
    .eq("id", taskId)
    .select("id, project_id, assignee_id, title, description, priority, status")
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data ? mapTask(data) : null;
}

export async function updateTask(
  taskId: string,
  input: UpdateTaskInput,
): Promise<Task | null> {
  const updates: {
    title?: string;
    description?: string;
    priority?: "low" | "medium" | "high";
    assignee_id?: string | null;
  } = {};
  if (input.title !== undefined) updates.title = input.title;
  if (input.description !== undefined) updates.description = input.description;
  if (input.priority !== undefined) updates.priority = input.priority;
  if (input.assigneeId !== undefined) updates.assignee_id = input.assigneeId;

  const { data, error } = await db()
    .from("tasks")
    .update(updates)
    .eq("id", taskId)
    .select("id, project_id, assignee_id, title, description, priority, status")
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data ? mapTask(data) : null;
}

export async function deleteTask(taskId: string): Promise<void> {
  const { error } = await db().from("tasks").delete().eq("id", taskId);
  if (error) throw new Error(error.message);
}
