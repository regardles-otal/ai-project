import Link from "next/link";
import { createProjectAction } from "./actions";

const errors: Record<string, string> = {
  name: "Вкажіть назву проєкту.",
  deadline: "Вкажіть дедлайн у UTC.",
  unregistered: "Користувача не зареєстровано",
  limit: "Досягнуто ліміту активних проєктів",
};

export default async function NewProjectPage({
  searchParams,
}: {
  searchParams?: Promise<{ error?: string }>;
}) {
  const query = searchParams ? await searchParams : {};

  return (
    <main className="min-h-screen bg-slate-50">
      <nav className="border-b border-slate-800 bg-slate-900 text-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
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

      <div className="mx-auto max-w-3xl px-5 py-10">
        <header className="mb-7">
          <h1 className="text-3xl font-bold text-slate-950">
            Створити проєкт
          </h1>
          <p className="mt-2 text-slate-600">
            Додайте ідею хакатону та запрошеного учасника.
          </p>
        </header>

        <form
          action={createProjectAction}
          className="grid gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <div className="grid gap-2">
            <label htmlFor="name" className="text-sm font-semibold">
              Назва проєкту *
            </label>
            <input
              id="name"
              name="name"
              required
              className="rounded-lg border border-slate-300 px-3 py-2.5"
              placeholder="Наприклад, EcoPulse"
            />
            {query.error === "name" && (
              <p className="text-sm text-rose-700">
                {errors.name}
              </p>
            )}
          </div>
          <div className="grid gap-2">
            <label htmlFor="description" className="text-sm font-semibold">
              Опис ідеї
            </label>
            <textarea
              id="description"
              name="description"
              rows={5}
              className="rounded-lg border border-slate-300 px-3 py-2.5"
              placeholder="Коротко опишіть рішення"
            />
          </div>
          <div className="grid gap-2">
            <label htmlFor="deadline" className="text-sm font-semibold">
              Дедлайн у UTC
            </label>
            <input
              id="deadline"
              name="deadline"
              type="datetime-local"
              required
              className="rounded-lg border border-slate-300 px-3 py-2.5"
            />
            {query.error === "deadline" && (
              <p className="text-sm text-rose-700">
                {errors.deadline}
              </p>
            )}
          </div>
          <div className="grid gap-2">
            <label htmlFor="email" className="text-sm font-semibold">
              Електронна пошта учасника (необов'язково)
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className="rounded-lg border border-slate-300 px-3 py-2.5"
              placeholder="name@example.com"
            />
          </div>
          {query.error && query.error !== "name" && query.error !== "deadline" && (
            <p className="text-sm font-semibold text-rose-700">
              {errors[query.error] ?? "Не вдалося додати учасника"}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-5 py-3 text-sm font-bold text-white hover:bg-indigo-500"
            >
              Створити проєкт
            </button>
            <Link
              href="/"
              className="text-sm font-semibold text-indigo-700 hover:underline"
            >
              Скасувати
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}
