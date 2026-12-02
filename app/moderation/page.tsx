import Link from "next/link";

const complaints = [
  {
    id: 1,
    project: "EcoPulse",
    projectId: "ecopulse",
    reason: "Невідповідний вміст",
    description: "У описі проєкту можуть бути порушені правила публікації.",
    status: "Нова",
  },
  {
    id: 2,
    project: "StudySync",
    projectId: "studysync",
    reason: "Спам або шахрайство",
    description: "Користувач повідомив про підозрілий рекламний вміст.",
    status: "Нова",
  },
];

export default function ModerationPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <nav className="border-b border-slate-800 bg-slate-900 text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link href="/" className="text-lg font-bold">HackPlan</Link>
          <Link href="/" className="text-sm font-semibold text-slate-200 hover:text-white">До каталогу</Link>
        </div>
      </nav>

      <div className="mx-auto max-w-6xl px-5 py-10">
        <header className="mb-7">
          <p className="text-sm font-semibold text-indigo-600">Розгляд скарг</p>
          <h1 className="mt-1 text-3xl font-bold">Панель модератора</h1>
        </header>

        <section className="grid gap-4" aria-label="Скарги проєктів">
          {complaints.map((complaint) => (
            <article key={complaint.id} className="grid gap-5 rounded-2xl border border-slate-200 bg-white p-5 md:grid-cols-[1fr_auto]">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-xl font-bold">{complaint.project}</h2>
                  <span className="rounded-full bg-amber-100 px-2 py-1 text-xs font-bold text-amber-800">Статус: {complaint.status}</span>
                </div>
                <p className="mt-3 text-sm"><strong>Причина:</strong> {complaint.reason}</p>
                <p className="mt-1 text-sm text-slate-500">{complaint.description}</p>
                <Link href={`/projects/${complaint.projectId}`} className="mt-3 inline-block text-sm font-semibold text-indigo-700 hover:underline">
                  Переглянути дошку проєкту
                </Link>
              </div>
              <div className="flex items-start gap-2">
                <span className="rounded-lg bg-rose-50 px-3 py-2 text-sm font-bold text-rose-700">Приховати проєкт</span>
                <span className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold">Відхилити скаргу</span>
              </div>
            </article>
          ))}
        </section>

        <Link href="/" className="mt-6 inline-block text-sm font-semibold text-indigo-700 hover:underline">До каталогу активних проєктів</Link>
      </div>
    </main>
  );
}
