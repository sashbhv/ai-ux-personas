import Link from "next/link";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-10 px-6 py-16">
      <header className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
          Iteration 0
        </p>
        <h1 className="text-4xl font-semibold text-slate-900 sm:text-5xl">
          AI UX Personas
        </h1>
        <p className="max-w-2xl text-lg text-slate-600">
          Scaffolded foundation for persona-driven UX insights. This workspace is
          ready for LLM logic and future product work.
        </p>
      </header>

      <section className="grid gap-6 md:grid-cols-3">
        {[
          {
            title: "Personas",
            description: "Create, store, and refine UX personas.",
          },
          {
            title: "Insights",
            description: "Surface research findings and behavioral cues.",
          },
          {
            title: "Playbooks",
            description: "Plan experiments and validate solutions.",
          },
        ].map((card) => (
          <div
            key={card.title}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <h2 className="text-lg font-semibold text-slate-900">
              {card.title}
            </h2>
            <p className="mt-2 text-sm text-slate-600">{card.description}</p>
          </div>
        ))}
      </section>

      <div>
        <Link
          href="/dashboard"
          className="inline-flex items-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white"
        >
          Open Dashboard
        </Link>
      </div>
    </main>
  );
}
