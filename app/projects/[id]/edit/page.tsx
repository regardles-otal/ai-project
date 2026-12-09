import Link from "next/link";
import { notFound } from "next/navigation";
import {
  addTeamMemberAction,
  createTaskAction,
  deleteTaskAction,
  removeTeamMemberAction,
  transferCaptainRoleAction,
  updateTaskAction,
} from "./actions";
import { getProjectById } from "@/lib/data/projects";
import { listTeamMembers } from "@/lib/data/members";
import {
  listTasksByProject,
  type TaskPriority,
} from "@/lib/data/tasks";

const priorityLabels: Record<TaskPriority, string> = {
  low: "Низький",
  medium: "Середній",
  high: "Високий",
};

export default async function EditProjectPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams?: Promise<{ memberError?: string; memberAdded?: string }>;
}) {
  const { id } = await params;
  const project = await getProjectById(id);
  if (!project) notFound();

  const query: { memberError?: string; memberAdded?: string } =
    (await searchParams) ?? {};
  const [tasks, members] = await Promise.all([
    listTasksByProject(id),
    listTeamMembers(id),
  ]);
  const memberErrors: Record<string, string> = {
    unregistered: "Користувача не зареєстровано",
    duplicate: "Уже в команді",
    limit: "Досягнуто ліміту активних проєктів",
  };

  return (
    <main className="min-h-screen bg-slate-50">
      <nav className="border-b border-slate-800 bg-slate-900 text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link href="/" className="text-lg font-bold">
            HackPlan
          </Link>
          <Link
            href="/"
            className="text-sm font-semibold text-slate-200 hover:text-white"
          >
            До каталогу
          </Link>
        </div>
      </nav>

      <div className="mx-auto max-w-6xl px-5 py-10">
        <header className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-indigo-600">
              Керування проєктом
            </p>
            <h1 className="mt-1 text-3xl font-bold">
              Завдання та команда: {project.name}
            </h1>
          </div>
          <Link
            href={`/projects/${id}`}
            className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold"
          >
            Повернутися до дошки
          </Link>
        </header>

        <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <section className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="text-xl font-bold">Додати завдання</h2>
            <form action={createTaskAction} className="mt-4 grid gap-4">
              <input type="hidden" name="projectId" value={id} />
              <div className="grid gap-2">
                <label htmlFor="task-title" className="text-sm font-semibold">
                  Назва завдання *
                </label>
                <input
                  id="task-title"
                  name="title"
                  required
                  className="rounded-lg border border-slate-300 px-3 py-2.5"
                />
              </div>
              <div className="grid gap-2">
                <label
                  htmlFor="task-description"
                  className="text-sm font-semibold"
                >
                  Опис
                </label>
                <textarea
                  id="task-description"
                  name="description"
                  rows={3}
                  className="rounded-lg border border-slate-300 px-3 py-2.5"
                />
              </div>
              <div className="grid gap-2">
                <label htmlFor="priority" className="text-sm font-semibold">
                  Пріоритет
                </label>
                <select
                  id="priority"
                  name="priority"
                  defaultValue="medium"
                  className="rounded-lg border border-slate-300 px-3 py-2.5"
                >
                  {Object.entries(priorityLabels).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid gap-2">
                <label htmlFor="assignee" className="text-sm font-semibold">
                  Виконавець
                </label>
                <select
                  id="assignee"
                  name="assigneeId"
                  defaultValue=""
                  className="rounded-lg border border-slate-300 px-3 py-2.5"
                >
                  <option value="">Без виконавця</option>
                  {members.map((member) => (
                    <option key={member.id} value={member.userId ?? member.id}>
                      {member.name ?? member.email}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="submit"
                className="justify-self-start rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-indigo-500"
              >
                Додати завдання
              </button>
            </form>

            <h2 className="mt-7 text-lg font-bold">Існуючі завдання</h2>
            {tasks.length === 0 ? (
              <p className="mt-3 text-sm text-slate-500">
                У цьому проєкті ще немає завдань
              </p>
            ) : (
              <div className="mt-3 divide-y divide-slate-200 border-y border-slate-200">
                {tasks.map((task) => (
                  <article key={task.id} className="py-4">
                    <form
                      action={updateTaskAction}
                      className="grid gap-3 sm:grid-cols-2"
                    >
                      <input type="hidden" name="projectId" value={id} />
                      <input type="hidden" name="taskId" value={task.id} />
                      <label className="grid gap-1 text-sm font-semibold">
                        Назва
                        <input
                          name="title"
                          defaultValue={task.title}
                          required
                          className="rounded-lg border border-slate-300 px-3 py-2 font-normal"
                        />
                      </label>
                      <label className="grid gap-1 text-sm font-semibold">
                        Опис
                        <input
                          name="description"
                          defaultValue={task.description}
                          className="rounded-lg border border-slate-300 px-3 py-2 font-normal"
                        />
                      </label>
                      <label className="grid gap-1 text-sm font-semibold">
                        Пріоритет
                        <select
                          name="priority"
                          defaultValue={task.priority}
                          className="rounded-lg border border-slate-300 px-3 py-2 font-normal"
                        >
                          {Object.entries(priorityLabels).map(
                            ([value, label]) => (
                              <option key={value} value={value}>
                                {label}
                              </option>
                            ),
                          )}
                        </select>
                      </label>
                      <label className="grid gap-1 text-sm font-semibold">
                        Виконавець
                        <select
                          name="assigneeId"
                          defaultValue={task.assigneeId ?? ""}
                          className="rounded-lg border border-slate-300 px-3 py-2 font-normal"
                        >
                          <option value="">Без виконавця</option>
                          {members.map((member) => (
                            <option
                              key={member.id}
                              value={member.userId ?? member.id}
                            >
                              {member.name ?? member.email}
                            </option>
                          ))}
                        </select>
                      </label>
                      <div className="flex items-center gap-2">
                        <button
                          type="submit"
                          className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-bold"
                        >
                          Зберегти зміни
                        </button>
                      </div>
                    </form>
                    <form action={deleteTaskAction} className="mt-2">
                      <input type="hidden" name="projectId" value={id} />
                      <input type="hidden" name="taskId" value={task.id} />
                      <button
                        type="submit"
                        className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-bold text-rose-700"
                      >
                        Видалити
                      </button>
                    </form>
                  </article>
                ))}
              </div>
            )}
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="text-xl font-bold">Команда</h2>
            <div className="mt-4 grid gap-3">
              {members.map((member) => (
                <div
                  key={member.id}
                  className="rounded-xl border border-slate-200 p-3"
                >
                  <p className="font-bold">{member.name ?? member.email}</p>
                  <p className="text-sm text-slate-500">
                    {member.role === "captain" ? "Капітан" : "Учасник"}
                  </p>
                  {member.role !== "captain" && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      <form action={transferCaptainRoleAction}>
                        <input type="hidden" name="projectId" value={id} />
                        <input
                          type="hidden"
                          name="memberId"
                          value={member.id}
                        />
                        <button
                          type="submit"
                          className="rounded-lg border border-slate-300 px-2 py-1 text-xs font-bold"
                        >
                          Передати права
                        </button>
                      </form>
                      <form action={removeTeamMemberAction}>
                        <input type="hidden" name="projectId" value={id} />
                        <input
                          type="hidden"
                          name="memberId"
                          value={member.id}
                        />
                        <button
                          type="submit"
                          className="rounded-lg bg-rose-50 px-2 py-1 text-xs font-bold text-rose-700"
                        >
                          Видалити
                        </button>
                      </form>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <form action={addTeamMemberAction} className="mt-5 grid gap-2">
              <input type="hidden" name="projectId" value={id} />
              <label htmlFor="member-email" className="text-sm font-semibold">
                Додати учасника за поштою
              </label>
              <input
                id="member-email"
                name="email"
                type="email"
                required
                className="rounded-lg border border-slate-300 px-3 py-2.5"
                placeholder="name@example.com"
              />
              <button
                type="submit"
                className="justify-self-start rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold"
              >
                Додати учасника
              </button>
            </form>
            {query.memberError && (
              <p className="mt-3 text-sm font-semibold text-rose-700">
                {memberErrors[query.memberError] ?? "Не вдалося додати учасника"}
              </p>
            )}
            {query.memberAdded === "1" && (
              <p className="mt-3 text-sm font-semibold text-emerald-700">
                Учасника додано до команди
              </p>
            )}
          </section>
        </div>

        <Link
          href="/"
          className="mt-6 inline-block text-sm font-semibold text-indigo-700 hover:underline"
        >
          До каталогу проєктів
        </Link>
      </div>
    </main>
  );
}
