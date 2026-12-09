export type TaskStatus = "todo" | "in_progress" | "done";
export type TaskPriority = "low" | "medium" | "high";

export type Task = {
  id: string;
  projectId: string;
  title: string;
  description: string;
  priority: TaskPriority;
  status?: TaskStatus;
  assigneeId?: string | null;
};

export type CreateTaskInput = Omit<Task, "id">;
export type UpdateTaskInput = Partial<
  Pick<Task, "title" | "description" | "priority" | "assigneeId">
>;

// ЗАГЛУШКА: реалізація на кроці 13
export async function listTasksByProject(projectId: string): Promise<Task[]> {
  return [];
}

// ЗАГЛУШКА: реалізація на кроці 13
export async function createTask(input: CreateTaskInput): Promise<Task> {
  return { id: "", ...input };
}

// ЗАГЛУШКА: реалізація на кроці 13
export async function updateTaskStatus(
  taskId: string,
  status: TaskStatus,
): Promise<Task | null> {
  return null;
}

// ЗАГЛУШКА: реалізація на кроці 13
export async function updateTask(
  taskId: string,
  input: UpdateTaskInput,
): Promise<Task | null> {
  return null;
}

// ЗАГЛУШКА: реалізація на кроці 13
export async function deleteTask(taskId: string): Promise<void> {
  return;
}
