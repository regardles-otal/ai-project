import { withMockMode } from "@/lib/data/mock-mode";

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

const tasks: Task[] = [
  {
    id: "task-ecopulse-1",
    projectId: "ecopulse",
    title: "Спроєктувати головний екран",
    description: "Підготувати адаптивний макет панелі прогресу.",
    priority: "high",
    status: "done",
    assigneeId: "user-olena",
  },
  {
    id: "task-ecopulse-2",
    projectId: "ecopulse",
    title: "Під'єднати облік щоденних звичок",
    description: "Додати форму та список записів користувача.",
    priority: "medium",
    status: "in_progress",
    assigneeId: "user-andrii",
  },
  {
    id: "task-ecopulse-3",
    projectId: "ecopulse",
    title: "Написати сценарії тестування",
    description: "Перевірити основні сценарії створення запису.",
    priority: "low",
    status: "todo",
    assigneeId: null,
  },
  {
    id: "task-campusnav-1",
    projectId: "campusnav",
    title: "Зібрати перелік корпусів",
    description: "Підготувати початкові дані для мапи кампусу.",
    priority: "medium",
    status: "todo",
    assigneeId: "user-ksenia",
  },
  {
    id: "task-studysync-1",
    projectId: "studysync",
    title: "Створити спільний календар",
    description: "Додати перегляд навчальних сесій команди.",
    priority: "high",
    status: "in_progress",
    assigneeId: "user-andrii",
  },
];

let nextTaskId = 1;

export async function listTasksByProject(projectId: string): Promise<Task[]> {
  return await withMockMode(
    tasks.filter((task) => task.projectId === projectId),
  );
}

export async function createTask(input: CreateTaskInput): Promise<Task> {
  const task: Task = {
    ...input,
    id: `task-${nextTaskId++}`,
    status: input.status ?? "todo",
    assigneeId: input.assigneeId ?? null,
  };
  tasks.push(task);
  return { ...task };
}

export async function updateTaskStatus(
  taskId: string,
  status: TaskStatus,
): Promise<Task | null> {
  const task = tasks.find((entry) => entry.id === taskId);
  if (!task) return null;
  task.status = status;
  return { ...task };
}

export async function updateTask(
  taskId: string,
  input: UpdateTaskInput,
): Promise<Task | null> {
  const task = tasks.find((entry) => entry.id === taskId);
  if (!task) return null;
  Object.assign(task, input);
  return { ...task };
}

export async function deleteTask(taskId: string): Promise<void> {
  const index = tasks.findIndex((task) => task.id === taskId);
  if (index !== -1) tasks.splice(index, 1);
}
