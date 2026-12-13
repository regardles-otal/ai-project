import type {
  CreateProjectInput,
  Project,
} from "@/lib/data/projects";

export type UpdateProjectInput = Partial<
  Pick<Project, "name" | "description" | "deadline">
>;

// ЗАГЛУШКА: реалізація на кроці 13.
export async function listActiveProjects(): Promise<Project[]> {
  return [];
}

// ЗАГЛУШКА: реалізація на кроці 13.
export async function getProjectById(id: string): Promise<Project | null> {
  void id;
  return null;
}

// ЗАГЛУШКА: реалізація на кроці 13.
export async function createProject(
  input: CreateProjectInput,
): Promise<Project> {
  return { ...input, id: "" };
}

// ЗАГЛУШКА: реалізація на кроці 13.
export async function updateProject(
  projectId: string,
  input: UpdateProjectInput,
): Promise<Project | null> {
  void projectId;
  void input;
  return null;
}

// ЗАГЛУШКА: реалізація на кроці 13.
export async function deleteProject(projectId: string): Promise<void> {
  void projectId;
  return;
}
