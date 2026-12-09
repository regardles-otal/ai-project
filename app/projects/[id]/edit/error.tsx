"use client";

export default function ProjectEditError({
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  return (
    <main className="mx-auto max-w-3xl p-8">
      <p className="text-slate-700">
        Не вдалося завантажити дані керування проєктом
      </p>
      <button
        type="button"
        onClick={() => retry()}
        className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
      >
        Спробувати ще раз
      </button>
    </main>
  );
}
