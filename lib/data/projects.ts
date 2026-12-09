export type ProjectStatus = "active" | "hidden";

export type Project = {
  id: string;
  name: string;
  description: string;
  deadline: string;
  status?: ProjectStatus;
};

export type CreateProjectInput = Omit<Project, "id">;

// ЗАГЛУШКА: реалізація на кроці 13
export async function listActiveProjects(): Promise<Project[]> {
  return [];
}

// ЗАГЛУШКА: реалізація на кроці 13
export async function getProjectById(id: string): Promise<Project | null> {
  return null;
}

// ЗАГЛУШКА: реалізація на кроці 13
export async function createProject(
  input: CreateProjectInput,
): Promise<Project> {
  return { id: "", ...input };
}

// ЗАГЛУШКА: реалізація на кроці 13
export async function deleteProject(projectId: string): Promise<void> {
  return;
}
