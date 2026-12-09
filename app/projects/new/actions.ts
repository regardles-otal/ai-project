"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { addTeamMember, listTeamMembers } from "@/lib/data/members";
import { createProject } from "@/lib/data/projects";
import { listActiveProjects } from "@/lib/data/projects";
import { findUserByEmail } from "@/lib/data/users";

export async function createProjectAction(formData: FormData) {
  const name = String(formData.get("name") ?? "");
  const description = String(formData.get("description") ?? "").trim();
  const deadline = String(formData.get("deadline") ?? "");
  const email = String(formData.get("email") ?? "").trim();

  if (!name.trim()) {
    redirect("/projects/new?error=name");
  }
  if (!deadline) {
    redirect("/projects/new?error=deadline");
  }

  if (email) {
    const user = await findUserByEmail(email);
    if (!user) redirect("/projects/new?error=unregistered");

    const activeProjects = await listActiveProjects();
    const projectMembers = await Promise.all(
      activeProjects.map((project) => listTeamMembers(project.id)),
    );
    const activeMembershipCount = projectMembers.filter((members) =>
      members.some((member) => member.userId === user.id),
    ).length;
    if (activeMembershipCount >= 3) {
      redirect("/projects/new?error=limit");
    }
  }

  const project = await createProject({ name, description, deadline });
  if (email) await addTeamMember(project.id, email);

  revalidatePath("/");
  revalidatePath(`/projects/${project.id}`);
  redirect(`/projects/${project.id}`);
}
