import Link from "next/link";
import { resolveComplaintAction } from "./actions";
import { listComplaints } from "@/lib/data/complaints";
import { getProjectById } from "@/lib/data/projects";

const complaintStatusLabels = {
  new: "Нова",
  hidden: "Приховано",
  rejected: "Відхилено",
};

function formatCreatedAt(date: string | undefined): string {
  if (!date) return "Дата невідома";
  return new Intl.DateTimeFormat("uk-UA", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  }).format(new Date(date));
}

export default async function ModerationPage() {
  const complaints = await listComplaints();
  const complaintData = await Promise.all(
    complaints.map(async (complaint) => ({
      complaint,
      project: await getProjectById(complaint.projectId),
    })),
  );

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
        <header className="mb-7">
          <p className="text-sm font-semibold text-indigo-600">
            Розгляд скарг
          </p>
          <h1 className="mt-1 text-3xl font-bold">Панель модератора</h1>
        </header>

        {complaintData.length === 0 ? (
          <section className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
            <p className="text-slate-600">
              Нових скарг на проєкти немає
            </p>
            <Link
              href="/"
              className="mt-4 inline-block rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
            >
              Повернутися до каталогу
            </Link>
          </section>
        ) : (
          <section className="grid gap-4" aria-label="Скарги проєктів">
            {complaintData.map(({ complaint, project }) => (
              <article
                key={complaint.id}
                className="grid gap-5 rounded-2xl border border-slate-200 bg-white p-5 md:grid-cols-[1fr_auto]"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-xl font-bold">
                      {project?.name ?? "Проєкт не знайдено"}
                    </h2>
                    <span className="rounded-full bg-amber-100 px-2 py-1 text-xs font-bold text-amber-800">
                      Статус:{" "}
                      {complaintStatusLabels[complaint.status ?? "new"]}
                    </span>
                  </div>
                  <p className="mt-3 text-sm">
                    <strong>Причина:</strong> {complaint.reason}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    {complaint.description}
                  </p>
                  <p className="mt-2 text-xs text-slate-500">
                    Дата: {formatCreatedAt(complaint.createdAt)} UTC
                  </p>
                  <Link
                    href={`/projects/${complaint.projectId}`}
                    className="mt-3 inline-block text-sm font-semibold text-indigo-700 hover:underline"
                  >
                    Переглянути дошку проєкту
                  </Link>
                </div>
                {complaint.status === "new" && (
                  <div className="flex items-start gap-2">
                    <form action={resolveComplaintAction}>
                      <input
                        type="hidden"
                        name="complaintId"
                        value={complaint.id}
                      />
                      <input
                        type="hidden"
                        name="projectId"
                        value={complaint.projectId}
                      />
                      <input type="hidden" name="decision" value="hidden" />
                      <button
                        type="submit"
                        className="rounded-lg bg-rose-50 px-3 py-2 text-sm font-bold text-rose-700"
                      >
                        Приховати проєкт
                      </button>
                    </form>
                    <form action={resolveComplaintAction}>
                      <input
                        type="hidden"
                        name="complaintId"
                        value={complaint.id}
                      />
                      <input
                        type="hidden"
                        name="projectId"
                        value={complaint.projectId}
                      />
                      <input type="hidden" name="decision" value="rejected" />
                      <button
                        type="submit"
                        className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold"
                      >
                        Відхилити скаргу
                      </button>
                    </form>
                  </div>
                )}
              </article>
            ))}
          </section>
        )}

        <Link
          href="/"
          className="mt-6 inline-block text-sm font-semibold text-indigo-700 hover:underline"
        >
          До каталогу активних проєктів
        </Link>
      </div>
    </main>
  );
}
