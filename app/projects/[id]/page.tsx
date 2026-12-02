import Link from "next/link";

const teams = [
  { name: "Olena K.", role: "Капітан" },
  { name: "andrii_dev", role: "Учасник" },
  { name: "ksenia.ui", role: "Учасник" },
];

const columns = [
  {
    title: "До виконання",
    tasks: [
      { title: "Створити макет головної", priority: "Високий", assignee: "Olena K." },
      { title: "Описати сценарії тестування", priority: "Низький", assignee: "Без виконавця" },
    ],
  },
  {
    title: "У роботі",
    tasks: [
      { title: "Налаштувати API даних", priority: "Середній", assignee: "andrii_dev" },
      { title: "Реалізувати пошук по кампусу", priority: "Високий", assignee: "ksenia.ui" },
    ],
  },
  {
    title: "Готово",
    tasks: [
      { title: "Підготувати презентацію", priority: "Середній", assignee: "Olena K." },
      { title: "Зібрати початковий дизайн", priority: "Низький", assignee: "andrii_dev" },
    ],
  },
];

export default async function ProjectBoardPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const projectNames: Record<string, string> = {
    ecopulse: "EcoPulse",
    campusnav: "CampusNav",
    studysync: "StudySync",
  };
  const projectName = projectNames[id] ?? "Проєкт хакатону";

  return (
    <main className="min-h-screen bg-slate-50">
      <nav className="border-b border-slate-800 bg-slate-900 text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link href="/" className="text-lg font-bold">HackPlan</Link>
          <Link href="/" className="text-sm font-semibold text-slate-200 hover:text-white">До каталогу</Link>
        </div>
      </nav>

      <div className="mx-auto max-w-6xl px-5 py-8">
        <section className="grid gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-[1fr_auto]">
          <div>
            <p className="text-sm font-semibold text-indigo-600">Дошка завдань</p>
            <h1 className="mt-1 text-3xl font-bold text-slate-950">{projectName}</h1>
            <p className="mt-2 max-w-2xl text-slate-600">Командний проєкт хакатону з чітким розподілом завдань та дедлайном у UTC.</p>
          </div>
          <div className="md:text-right">
            <p className="text-sm text-slate-500">Дедлайн</p>
            <p className="mt-1 font-bold">20 грудня 2026, 18:00 UTC</p>
            <div className="mt-3 h-2 w-48 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full w-1/2 rounded-full bg-indigo-500" />
            </div>
            <p className="mt-2 text-sm font-semibold text-slate-700">3 / 6 завдань (50%)</p>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-lg font-bold">Склад команди</h2>
            <Link href={`/projects/${id}/edit`} className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700">
              Керувати проєктом
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {teams.map((member) => (
              <div key={member.name} className="rounded-xl border border-slate-200 px-4 py-3">
                <p className="font-bold">{member.name}</p>
                <p className="mt-1 text-sm text-slate-500">{member.role}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-5 flex gap-2 overflow-x-auto" aria-label="Фільтр колонок">
          {["Усі завдання", "До виконання", "У роботі", "Готово"].map((label) => (
            <span key={label} className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold">{label}</span>
          ))}
        </div>

        <section className="mt-4 grid gap-4 md:grid-cols-3" aria-label="Дошка завдань">
          {columns.map((column) => (
            <div key={column.title} className="min-h-72 rounded-2xl bg-slate-100 p-3">
              <h2 className="mb-3 px-1 text-sm font-bold text-slate-800">{column.title}</h2>
              <div className="grid gap-3">
                {column.tasks.map((task) => (
                  <article key={task.title} className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
                    <span className="rounded-full bg-indigo-50 px-2 py-1 text-xs font-bold text-indigo-700">Пріоритет: {task.priority}</span>
                    <h3 className="mt-3 font-bold">{task.title}</h3>
                    <p className="mt-2 text-sm text-slate-500">Виконавець: {task.assignee}</p>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </section>

        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="text-lg font-bold">Подати скаргу на проєкт</h2>
          <form className="mt-4 grid gap-4 sm:grid-cols-2">
            <div className="grid gap-2">
              <label htmlFor="complaint-reason" className="text-sm font-semibold">Причина</label>
              <select id="complaint-reason" name="reason" className="rounded-lg border border-slate-300 px-3 py-2.5">
                <option>Невідповідний вміст</option>
                <option>Порушення правил хакатону</option>
                <option>Спам або шахрайство</option>
              </select>
            </div>
            <div className="grid gap-2 sm:col-span-2">
              <label htmlFor="complaint-description" className="text-sm font-semibold">Опис</label>
              <textarea id="complaint-description" name="description" rows={3} className="rounded-lg border border-slate-300 px-3 py-2.5" />
            </div>
            <span className="justify-self-start rounded-lg bg-rose-600 px-4 py-2.5 text-sm font-bold text-white">Надіслати скаргу</span>
          </form>
        </section>

        <Link href="/" className="mt-6 inline-block rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold">До каталогу</Link>
      </div>
    </main>
  );
}
