import type {
  CreateProjectInput,
  Project,
} from "@/lib/data/projects";
import { db } from "@/lib/data/db/client";

export type UpdateProjectInput = Partial<
  Pick<Project, "name" | "description" | "deadline">
>;

function mapProject(row: {
  id: string;
  title: string;
  idea_description: string;
  deadline_at: string;
  publication_status: "active" | "hidden";
}): Project {
  return {
    id: row.id,
    name: row.title,
    description: row.idea_description,
    deadline: row.deadline_at,
    status: row.publication_status,
  };
}

export async function listActiveProjects(): Promise<Project[]> {
  const { data, error } = await db()
    .from("projects")
    .select("id, title, idea_description, deadline_at, publication_status")
    .eq("publication_status", "active");

  if (error) throw new Error(error.message);
  return data.map(mapProject);
}

export async function getProjectById(id: string): Promise<Project | null> {
  const { data, error } = await db()
    .from("projects")
    .select("id, title, idea_description, deadline_at, publication_status")
    .eq("id", id)
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data ? mapProject(data) : null;
}

export async function createProject(
  input: CreateProjectInput,
): Promise<Project> {
  const { data, error } = await db()
    .from("projects")
    .insert({
      title: input.name.trim(),
      idea_description: input.description,
      deadline_at: input.deadline,
      publication_status: input.status ?? "active",
    })
    .select("id, title, idea_description, deadline_at, publication_status")
    .single();

  if (error) throw new Error(error.message);
  return mapProject(data);
}

export async function updateProject(
  projectId: string,
  input: UpdateProjectInput,
): Promise<Project | null> {
  const updates: {
    title?: string;
    idea_description?: string;
    deadline_at?: string;
  } = {};
  if (input.name !== undefined) updates.title = input.name;
  if (input.description !== undefined) {
    updates.idea_description = input.description;
  }
  if (input.deadline !== undefined) updates.deadline_at = input.deadline;

  const { data, error } = await db()
    .from("projects")
    .update(updates)
    .eq("id", projectId)
    .select("id, title, idea_description, deadline_at, publication_status")
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data ? mapProject(data) : null;
}

export async function deleteProject(projectId: string): Promise<void> {
  const { error } = await db().from("projects").delete().eq("id", projectId);
  if (error) throw new Error(error.message);
}
