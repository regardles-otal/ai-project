import { describe, expect, it } from "vitest";
import {
  createProject,
  listActiveProjects,
} from "@/lib/data/projects";
import {
  createTask,
  listTasksByProject,
  updateTaskStatus,
} from "@/lib/data/tasks";
import {
  createComplaint,
  listComplaints,
  resolveComplaint,
} from "@/lib/data/complaints";

describe("командний планер хакатону", () => {
  it("після створення проєкту він з'являється у списку активних проєктів", async () => {
    const projectName = "Planner test project 1";

    await createProject({
      name: projectName,
      description: "Project created by the planner test.",
      deadline: "2027-01-15T12:00:00Z",
    });

    const projects = await listActiveProjects();

    expect(projects.some((project) => project.name === projectName)).toBe(true);
  });

  it("порожня назва не створює проєкт", async () => {
    await expect(
      createProject({
        name: "   ",
        description: "This project should not be created.",
        deadline: "2027-01-16T12:00:00Z",
      }),
    ).rejects.toThrow();
  });

  it("після додавання завдання воно з'являється у списку завдань проєкту", async () => {
    const projectId = "planner-task-project-3";
    const taskTitle = "Planner test task 3";

    await createTask({
      projectId,
      title: taskTitle,
      description: "Task created by the planner test.",
      priority: "medium",
    });

    const tasks = await listTasksByProject(projectId);

    expect(tasks.some((task) => task.title === taskTitle)).toBe(true);
  });

  it("зміна статусу завдання оновлює його статус у списку завдань проєкту", async () => {
    const task = await createTask({
      projectId: "planner-task-project-4",
      title: "Planner test task 4",
      description: "Task status is updated by the planner test.",
      priority: "high",
    });

    const updatedTask = await updateTaskStatus(task.id, "done");

    expect(updatedTask).not.toBeNull();
    expect(updatedTask?.status).toBe("done");
  });

  it("приховування проєкту за скаргою змінює статус скарги та прибирає проєкт з активних", async () => {
    const projectName = "Planner test project 5";
    const project = await createProject({
      name: projectName,
      description: "Project reported by the planner test.",
      deadline: "2027-01-19T12:00:00Z",
    });
    const complaint = await createComplaint({
      projectId: project.id,
      reason: "Inappropriate content",
      description: "Complaint created by the planner test.",
    });

    await resolveComplaint(complaint.id, "hidden");

    const complaints = await listComplaints();
    const activeProjects = await listActiveProjects();

    expect(
      complaints.some(
        (entry) => entry.id === complaint.id && entry.status === "hidden",
      ),
    ).toBe(true);
    expect(
      activeProjects.some((entry) => entry.name === projectName),
    ).toBe(false);
  });
});
