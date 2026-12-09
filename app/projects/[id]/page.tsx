import Link from "next/link";
import { notFound } from "next/navigation";
import { changeTaskStatusAction, submitComplaintAction } from "./actions";
import { getProjectById } from "@/lib/data/projects";
import { listTeamMembers } from "@/lib/data/members";
import { listTasksByProject, type TaskStatus } from "@/lib/data/tasks";

const columns: { status: TaskStatus; title: string }[] = [
  { status: "todo", title: "До виконання" },
  { status: "in_progress", title: "У роботі" },
  { status: "done", title: "Готово" },
];

const priorityLabels = {
  low: "Низький",
  medium: "Середній",
  high: "Високий",
};

function formatDeadline(deadline: string): string {
  return new Intl.DateTimeFormat("uk-UA", {
    dateStyle: "long",
    timeStyle: "short",
    timeZone: "UTC",
  }).format(new Date(deadline));
}

export default async function ProjectBoardPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams?: Promise<{ reported?: string }>;
}) {
  const { id } = await params;
  const project = await getProjectById(id);
  if (!project) notFound();

  const query: { reported?: string } = (await searchParams) ?? {};
  const [tasks, members] = await Promise.all([
    listTasksByProject(id),
    listTeamMembers(id),
  ]);
  const completed = tasks.filter((task) => task.status === "done").length;
  const percent =
    tasks.length === 0 ? 0 : Math.round((completed / tasks.length) * 100);
  const deadlinePassed = new Date(project.deadline).getTime() < Date.now();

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

      <div className="mx-auto max-w-6xl px-5 py-8">
        <section className="grid gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-[1fr_auto]">
          <div>
            <p className="text-sm font-semibold text-indigo-600">
              Дошка завдань
            </p>
            <h1 className="mt-1 text-3xl font-bold text-slate-950">
              {project.name}
            </h1>
            <p className="mt-2 max-w-2xl text-slate-600">
              {project.description}
            </p>
            {deadlinePassed && (
              <p className="mt-4 font-semibold text-rose-700">
                Дедлайн хакатону минув
              </p>
            )}
          </div>
          <div className="md:text-right">
            <p className="text-sm text-slate-500">Дедлайн (UTC)</p>
            <p className="mt-1 font-bold">
              {formatDeadline(project.deadline)} UTC
            </p>
            <div className="mt-3 h-2 w-48 overflow-hidden rounded-full bg-slate-100 md:ml-auto">
              <div
                className="h-full rounded-full bg-indigo-500"
                style={{ width: `${percent}%` }}
              />
            </div>
            <p className="mt-2 text-sm font-semibold text-slate-700">
              {completed} / {tasks.length} завдань ({percent}%)
            </p>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold">Склад команди</h2>
            <Link
              href={`/projects/${id}/edit`}
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"
            >
              Керувати завданнями
            </Link>
          </div>
          {members.length === 0 ? (
            <p className="text-sm text-slate-500">Команду ще не сформовано.</p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-3">
              {members.map((member) => (
                <div
                  key={member.id}
                  className="rounded-xl border border-slate-200 px-4 py-3"
                >
                  <p className="font-bold">{member.name ?? member.email}</p>
                  <p className="mt-1 text-sm text-slate-500">
                    {member.role === "captain" ? "Капітан" : "Учасник"}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        {tasks.length === 0 ? (
          <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-8 text-center">
            <p className="text-slate-600">На дошці ще немає завдань</p>
            <Link
              href={`/projects/${id}/edit`}
              className="mt-4 inline-block rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
            >
              Керувати завданнями
            </Link>
          </section>
        ) : (
          <section
            className="mt-5 grid gap-4 md:grid-cols-3"
            aria-label="Дошка завдань"
          >
            {columns.map((column) => {
              const columnTasks = tasks.filter(
                (task) => (task.status ?? "todo") === column.status,
              );
              return (
                <div
                  key={column.status}
                  className="min-h-72 rounded-2xl bg-slate-100 p-3"
                >
                  <h2 className="mb-3 px-1 text-sm font-bold text-slate-800">
                    {column.title}
                  </h2>
                  <div className="grid gap-3">
                    {columnTasks.map((task) => {
                      const assignee = members.find(
                        (member) =>
                          member.userId === task.assigneeId ||
                          member.id === task.assigneeId,
                      );
                      return (
                        <article
                          key={task.id}
                          className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                        >
                          <span className="rounded-full bg-indigo-50 px-2 py-1 text-xs font-bold text-indigo-700">
                            Пріоритет: {priorityLabels[task.priority]}
                          </span>
                          <h3 className="mt-3 font-bold">{task.title}</h3>
                          {task.description && (
                            <p className="mt-2 text-sm text-slate-600">
                              {task.description}
                            </p>
                          )}
                          <p className="mt-2 text-sm text-slate-500">
                            Виконавець:{" "}
                            {assignee?.name ?? "Без виконавця"}
                          </p>
                          {!deadlinePassed && (
                            <form
                              action={changeTaskStatusAction}
                              className="mt-3 flex gap-2"
                            >
                              <input
                                type="hidden"
                                name="taskId"
                                value={task.id}
                              />
                              <input
                                type="hidden"
                                name="projectId"
                                value={id}
                              />
                              <select
                                name="status"
                                defaultValue={task.status ?? "todo"}
                                aria-label={`Статус завдання ${task.title}`}
                                className="min-w-0 flex-1 rounded-lg border border-slate-300 px-2 py-1 text-sm"
                              >
                                {columns.map((option) => (
                                  <option
                                    key={option.status}
                                    value={option.status}
                                  >
                                    {option.title}
                                  </option>
                                ))}
                              </select>
                              <button
                                type="submit"
                                className="rounded-lg bg-indigo-600 px-3 py-1 text-xs font-semibold text-white hover:bg-indigo-500"
                              >
                                Змінити
                              </button>
                            </form>
                          )}
                        </article>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </section>
        )}

        {query.reported === "1" && (
          <p className="mt-5 rounded-lg bg-emerald-50 p-4 text-sm font-semibold text-emerald-800">
            Скаргу надіслано
          </p>
        )}

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-lg font-bold">Поскаржитися на проєкт</h2>
          <form
            action={submitComplaintAction}
            className="mt-4 grid gap-4 sm:grid-cols-2"
          >
            <input type="hidden" name="projectId" value={id} />
            <div className="grid gap-2">
              <label htmlFor="complaint-reason" className="text-sm font-semibold">
                Причина
              </label>
              <select
                id="complaint-reason"
                name="reason"
                className="rounded-lg border border-slate-300 px-3 py-2.5"
              >
                <option>Невідповідний вміст</option>
                <option>Порушення правил хакатону</option>
                <option>Спам або шахрайство</option>
              </select>
            </div>
            <div className="grid gap-2 sm:col-span-2">
              <label
                htmlFor="complaint-description"
                className="text-sm font-semibold"
              >
                Опис
              </label>
              <textarea
                id="complaint-description"
                name="description"
                rows={3}
                required
                className="rounded-lg border border-slate-300 px-3 py-2.5"
              />
            </div>
            <button
              type="submit"
              className="justify-self-start rounded-lg bg-rose-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-rose-500"
            >
              Надіслати скаргу
            </button>
          </form>
        </section>

        <Link
          href="/"
          className="mt-6 inline-block rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold"
        >
          До каталогу
        </Link>
      </div>
    </main>
  );
}
