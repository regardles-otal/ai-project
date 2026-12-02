import Link from "next/link";

const projects = [
  {
    id: "ecopulse",
    title: "EcoPulse",
    description: "Трекер вуглецевого сліду для щоденного моніторингу екологічних звичок.",
    deadline: "2026-12-20T18:00:00Z",
    completed: 4,
    total: 7,
  },
  {
    id: "campusnav",
    title: "CampusNav",
    description: "Навігація кампусом із маршрутами до аудиторій, їдалень і навчальних зон.",
    deadline: "2026-12-22T12:00:00Z",
    completed: 0,
    total: 0,
  },
  {
    id: "studysync",
    title: "StudySync",
    description: "Планер підготовки до сесії для спільного розподілу тем і навчальних сесій.",
    deadline: "2026-12-18T20:30:00Z",
    completed: 3,
    total: 5,
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <nav className="border-b border-slate-800 bg-slate-900 text-white" aria-label="Навігація">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link href="/" className="text-lg font-bold">HackPlan</Link>
          <div className="flex items-center gap-2">
            <Link href="/projects/new" className="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-semibold hover:bg-indigo-400">
              Створити проєкт
            </Link>
            <Link href="/moderation" className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-200 hover:bg-slate-800">
              Модерація
            </Link>
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-6xl px-5 py-10">
        <header className="mb-7">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-indigo-600">Хакатон 2026</p>
          <h1 className="text-3xl font-bold text-slate-950">Каталог активних проєктів</h1>
        </header>

        <section className="grid gap-5 md:grid-cols-2 lg:grid-cols-3" aria-label="Активні проєкти">
          {projects.map((project) => {
            const percent = project.total === 0 ? 0 : Math.round((project.completed / project.total) * 100);
            return (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md"
              >
                <h2 className="text-xl font-bold text-slate-950">{project.title}</h2>
                <p className="mt-2 min-h-12 text-sm leading-6 text-slate-600">{project.description}</p>
                <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-indigo-500" style={{ width: `${percent}%` }} />
                </div>
                <div className="mt-3 flex items-end justify-between gap-3 text-sm">
                  <span className="font-semibold text-slate-700">
                    {project.completed} / {project.total} завдань ({percent}%)
                  </span>
                </div>
                <p className="mt-2 text-xs text-slate-500">Дедлайн: {project.deadline}</p>
              </Link>
            );
          })}
        </section>
      </div>
    </main>
  );
}
