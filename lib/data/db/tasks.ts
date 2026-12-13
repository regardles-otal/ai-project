import type {
  CreateTaskInput,
  Task,
  TaskStatus,
  UpdateTaskInput,
} from "@/lib/data/tasks";

// ЗАГЛУШКА: реалізація на кроці 13.
export async function listTasksByProject(projectId: string): Promise<Task[]> {
  void projectId;
  return [];
}

// ЗАГЛУШКА: реалізація на кроці 13.
export async function createTask(input: CreateTaskInput): Promise<Task> {
  return { ...input, id: "" };
}

// ЗАГЛУШКА: реалізація на кроці 13.
export async function updateTaskStatus(
  taskId: string,
  status: TaskStatus,
): Promise<Task | null> {
  void taskId;
  void status;
  return null;
}

// ЗАГЛУШКА: реалізація на кроці 13.
export async function updateTask(
  taskId: string,
  input: UpdateTaskInput,
): Promise<Task | null> {
  void taskId;
  void input;
  return null;
}

// ЗАГЛУШКА: реалізація на кроці 13.
export async function deleteTask(taskId: string): Promise<void> {
  void taskId;
  return;
}
