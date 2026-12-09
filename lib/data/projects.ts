import { withMockMode } from "@/lib/data/mock-mode";

export type ProjectStatus = "active" | "hidden";

export type Project = {
  id: string;
  name: string;
  description: string;
  deadline: string;
  status?: ProjectStatus;
};

export type CreateProjectInput = Omit<Project, "id">;

const projects: Project[] = [
  {
    id: "ecopulse",
    name: "EcoPulse",
    description:
      "Трекер вуглецевого сліду для щоденного моніторингу екологічних звичок.",
    deadline: "2027-01-20T18:00:00Z",
    status: "active",
  },
  {
    id: "campusnav",
    name: "CampusNav",
    description:
      "Навігація кампусом із маршрутами до аудиторій, їдалень і навчальних зон.",
    deadline: "2027-01-22T12:00:00Z",
    status: "active",
  },
  {
    id: "studysync",
    name: "StudySync",
    description:
      "Планер підготовки до сесії для спільного розподілу тем і навчальних сесій.",
    deadline: "2027-01-18T20:30:00Z",
    status: "active",
  },
];

let nextProjectId = 1;

export async function listActiveProjects(): Promise<Project[]> {
  return await withMockMode(
    projects.filter((project) => project.status === "active"),
  );
}

export async function getProjectById(id: string): Promise<Project | null> {
  const result = await withMockMode(
    projects.filter((project) => project.id === id),
  );
  return result[0] ?? null;
}

export async function createProject(
  input: CreateProjectInput,
): Promise<Project> {
  if (!input.name.trim()) {
    throw new Error("Назва проєкту обов'язкова.");
  }

  const project: Project = {
    ...input,
    id: `project-${nextProjectId++}`,
    name: input.name.trim(),
    status: "active",
  };
  projects.push(project);
  return { ...project };
}

export async function deleteProject(projectId: string): Promise<void> {
  const index = projects.findIndex((project) => project.id === projectId);
  if (index === -1) return;
  projects.splice(index, 1);
}

export function hideProjectForComplaint(projectId: string): void {
  const project = projects.find((entry) => entry.id === projectId);
  if (!project) {
    throw new Error("Проєкт скарги не знайдено.");
  }
  project.status = "hidden";
}
