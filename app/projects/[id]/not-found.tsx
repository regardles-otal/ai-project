import Link from "next/link";

export default function ProjectNotFound() {
  return (
    <main className="mx-auto max-w-3xl p-8">
      <p className="text-slate-700">Проєкт не знайдено</p>
      <Link
        href="/"
        className="mt-4 inline-block rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
      >
        До каталогу
      </Link>
    </main>
  );
}
