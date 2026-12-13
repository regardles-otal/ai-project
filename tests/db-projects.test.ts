import { addTeamMember, listTeamMembers, removeTeamMember } from "@/lib/data/db/members";
import { db } from "@/lib/data/db/client";
import {
  createProject,
  deleteProject,
  getProjectById,
  updateProject,
} from "@/lib/data/db/projects";
import { describe, expect, it } from "vitest";

function projectInput(name: string) {
  return {
    name,
    description: "Проєкт для інтеграційного тесту.",
    deadline: "2027-01-15T12:00:00Z",
  };
}

describe("робота з проєктами в базі даних", () => {
  it("створений запис читається назад: створений проєкт читається назад за id", async () => {
    const name = `тест-${Date.now()}`;
    const created = await createProject(projectInput(name));

    try {
      const found = await getProjectById(created.id);

      expect(found).not.toBeNull();
      expect(found?.name).toBe(name);
    } finally {
      await deleteProject(created.id);
    }
  });

  it("видалений запис не знаходиться: видалений проєкт не знаходиться за id", async () => {
    const created = await createProject(projectInput(`тест-${Date.now()}`));

    try {
      expect(await getProjectById(created.id)).not.toBeNull();

      await deleteProject(created.id);

      expect(await getProjectById(created.id)).toBeNull();
    } finally {
      await deleteProject(created.id);
    }
  });

  it("обов'язкове поле не приймає порожнє значення: порожня назва проєкту не приймається", async () => {
    await expect(
      createProject(projectInput("   ")),
    ).rejects.toThrow();
  });

  it("оновлення змінює запис: оновлення проєкту змінює його назву та опис", async () => {
    const created = await createProject(projectInput(`тест-${Date.now()}`));
    const updatedName = `оновлений-${Date.now()}`;
    const updatedDescription = "Оновлений опис інтеграційного тесту.";

    try {
      await updateProject(created.id, {
        name: updatedName,
        description: updatedDescription,
      });

      const found = await getProjectById(created.id);

      expect(found?.name).toBe(updatedName);
      expect(found?.description).toBe(updatedDescription);
    } finally {
      await deleteProject(created.id);
    }
  });

  it("зв'язок «багато до багатьох» створюється і читається: доданий учасник команди читається у списку учасників проєкту", async () => {
    const client = db();
    const email = `test-${Date.now()}@example.com`;
    const { data: profile, error: profileError } = await client
      .from("profiles")
      .insert({ name: "Test profile", email, role: "user" })
      .select("id")
      .single();

    if (profileError) throw profileError;
    if (!profile) throw new Error("Не вдалося створити тестовий профіль.");

    let projectId: string | undefined;
    let memberId: string | undefined;

    try {
      const project = await createProject(projectInput(`тест-${Date.now()}`));
      projectId = project.id;

      const member = await addTeamMember(project.id, email);
      memberId = member.id;

      const members = await listTeamMembers(project.id);

      expect(members.some((entry) => entry.email === email)).toBe(true);
    } finally {
      try {
        if (projectId !== undefined && memberId !== undefined) {
          await removeTeamMember(projectId, memberId);
        }
      } finally {
        try {
          if (projectId !== undefined) await deleteProject(projectId);
        } finally {
          const { error } = await client
            .from("profiles")
            .delete()
            .eq("id", profile.id);
          if (error) throw error;
        }
      }
    }
  });
});
