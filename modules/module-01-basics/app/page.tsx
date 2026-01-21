// This is a Server Component by default in Next.js App Router.
export default function HomePage() {
  return (
    <main className="mx-auto flex max-w-4xl flex-col gap-6 px-6 py-16">
      <section className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-widest text-slate-500">
          Module 01
        </p>
        <h1 className="text-4xl font-bold text-slate-900">
          Next.js + TypeScript + Tailwind CSS Basics
        </h1>
        <p className="text-base leading-relaxed text-slate-600">
          This page demonstrates a minimal App Router setup with Tailwind styling.
          We keep everything simple so you can focus on fundamentals.
        </p>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Why this matters</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-600">
          <li>
            <strong>App Router:</strong> routes are just folders + files.
          </li>
          <li>
            <strong>TypeScript:</strong> static typing makes refactors safe.
          </li>
          <li>
            <strong>Tailwind:</strong> rapid styling without writing CSS files.
          </li>
        </ul>
      </section>
    </main>
  );
}
