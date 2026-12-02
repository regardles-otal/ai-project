import Link from "next/link";

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const tasks = [
    { title: "Створити макет головної", description: "Базові екрани та адаптивність", priority: "Високий" },
    { title: "Налаштувати API даних", description: "Підключення публічного джерела даних", priority: "Середній" },
  ];

  const members = [
    { name: "Olena K.", role: "Капітан" },
    { name: "andrii_dev", role: "Учасник" },
    { name: "ksenia.ui", role: "Учасник" },
  ];

  return (
    <main className="min-h-screen bg-slate-50">
      <nav className="border-b border-slate-800 bg-slate-900 text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link href="/" className="text-lg font-bold">HackPlan</Link>
          <Link href="/" className="text-sm font-semibold text-slate-200 hover:text-white">До каталогу</Link>
        </div>
      </nav>

      <div className="mx-auto max-w-6xl px-5 py-10">
        <header className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-indigo-600">Керування проєктом</p>
            <h1 className="mt-1 text-3xl font-bold">Завдання та команда</h1>
          </div>
          <Link href={`/projects/${id}`} className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold">
            Повернутися до дошки
          </Link>
        </header>

        <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
          <section className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="text-xl font-bold">Додати завдання</h2>
            <form className="mt-4 grid gap-4">
              <div className="grid gap-2">
                <label htmlFor="task-title" className="text-sm font-semibold">Назва завдання *</label>
                <input id="task-title" name="title" className="rounded-lg border border-slate-300 px-3 py-2.5" />
              </div>
              <div className="grid gap-2">
                <label htmlFor="task-description" className="text-sm font-semibold">Опис</label>
                <textarea id="task-description" name="description" rows={3} className="rounded-lg border border-slate-300 px-3 py-2.5" />
              </div>
              <div className="grid gap-2">
                <label htmlFor="priority" className="text-sm font-semibold">Пріоритет</label>
                <select id="priority" name="priority" className="rounded-lg border border-slate-300 px-3 py-2.5">
                  <option>Низький</option>
                  <option>Середній</option>
                  <option>Високий</option>
                </select>
              </div>
              <div className="grid gap-2">
                <label htmlFor="assignee" className="text-sm font-semibold">Виконавець</label>
                <select id="assignee" name="assignee" className="rounded-lg border border-slate-300 px-3 py-2.5">
                  <option>Без виконавця</option>
                  <option>Olena K.</option>
                  <option>andrii_dev</option>
                  <option>ksenia.ui</option>
                </select>
              </div>
              <span className="justify-self-start rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white">Додати завдання</span>
            </form>

            <h2 className="mt-7 text-lg font-bold">Існуючі завдання</h2>
            <div className="mt-3 divide-y divide-slate-200 border-y border-slate-200">
              {tasks.map((task) => (
                <article key={task.title} className="grid gap-3 py-4 sm:grid-cols-[1fr_auto]">
                  <div>
                    <h3 className="font-bold">{task.title}</h3>
                    <p className="mt-1 text-sm text-slate-500">{task.description}</p>
                    <p className="mt-1 text-xs font-semibold text-indigo-700">Пріоритет: {task.priority}</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-bold">Редагувати</span>
                    <span className="rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700">Видалити</span>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="text-xl font-bold">Команда</h2>
            <div className="mt-4 grid gap-3">
              {members.map((member) => (
                <div key={member.name} className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-3">
                  <div>
                    <p className="font-bold">{member.name}</p>
                    <p className="text-sm text-slate-500">{member.role}</p>
                  </div>
                  {member.role !== "Капітан" && (
                    <div className="flex gap-2">
                      <span className="rounded-lg border border-slate-300 px-2 py-1 text-xs font-bold">Передати права</span>
                      <span className="rounded-lg bg-rose-50 px-2 py-1 text-xs font-bold text-rose-700">Видалити</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-5 grid gap-2">
              <label htmlFor="member-email" className="text-sm font-semibold">Додати учасника за поштою</label>
              <input id="member-email" type="email" className="rounded-lg border border-slate-300 px-3 py-2.5" placeholder="name@example.com" />
              <span className="justify-self-start rounded-lg border border-slate-300 px-3 py-2 text-sm font-bold">Додати учасника</span>
            </div>
          </section>
        </div>

        <Link href="/" className="mt-6 inline-block text-sm font-semibold text-indigo-700 hover:underline">До каталогу проєктів</Link>
      </div>
    </main>
  );
}
