import Link from "next/link";
import { listActiveProjects } from "@/lib/data/projects";
import { listTasksByProject } from "@/lib/data/tasks";

function formatDeadline(deadline: string): string {
  return new Intl.DateTimeFormat("uk-UA", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  }).format(new Date(deadline));
}

export default async function HomePage() {
  const projects = await listActiveProjects();
  const projectData = await Promise.all(
    projects.map(async (project) => ({
      project,
      tasks: await listTasksByProject(project.id),
    })),
  );

  return (
    <main className="min-h-screen bg-slate-50">
      <nav
        className="border-b border-slate-800 bg-slate-900 text-white"
        aria-label="Навігація"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link href="/" className="text-lg font-bold">
            HackPlan
          </Link>
          <div className="flex items-center gap-2">
            <Link
              href="/projects/new"
              className="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold hover:bg-indigo-400"
            >
              Створити проєкт
            </Link>
            <Link
              href="/moderation"
              className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-200 hover:bg-slate-800"
            >
              Модерація
            </Link>
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-6xl px-5 py-10">
        <header className="mb-7">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-indigo-600">
            Хакатон 2026
          </p>
          <h1 className="text-3xl font-bold text-slate-950">
            Каталог активних проєктів
          </h1>
        </header>

        {projectData.length === 0 ? (
          <section className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
            <p className="text-slate-600">
              Активних проєктів хакатону ще немає
            </p>
            <Link
              href="/projects/new"
              className="mt-4 inline-block rounded-lg bg-indigo-600 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-500"
            >
              Створити проєкт
            </Link>
          </section>
        ) : (
          <section
            className="grid gap-5 md:grid-cols-2 lg:grid-cols-3"
            aria-label="Активні проєкти"
          >
            {projectData.map(({ project, tasks }) => {
              const total = tasks.length;
              const completed = tasks.filter(
                (task) => task.status === "done",
              ).length;
              const percent =
                total === 0 ? 0 : Math.round((completed / total) * 100);
              const deadlinePassed =
                new Date(project.deadline).getTime() < Date.now();

              return (
                <Link
                  key={project.id}
                  href={`/projects/${project.id}`}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md"
                >
                  <h2 className="text-xl font-bold text-slate-950">
                    {project.name}
                  </h2>
                  <p className="mt-2 min-h-12 text-sm leading-6 text-slate-600">
                    {project.description}
                  </p>
                  <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-indigo-500"
                      style={{ width: `${percent}%` }}
                    />
                  </div>
                  <div className="mt-3 text-sm font-semibold text-slate-700">
                    {completed} / {total} завдань ({percent}%)
                  </div>
                  <p className="mt-2 text-xs text-slate-500">
                    Дедлайн: {formatDeadline(project.deadline)} UTC
                  </p>
                  {deadlinePassed && (
                    <p className="mt-2 text-sm font-semibold text-rose-700">
                      Дедлайн хакатону минув
                    </p>
                  )}
                </Link>
              );
            })}
          </section>
        )}
      </div>
    </main>
  );
}
