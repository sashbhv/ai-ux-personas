export default function DashboardPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col gap-8 px-6 py-12">
      <header className="flex flex-col gap-2">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-slate-500">
          Dashboard
        </p>
        <h1 className="text-3xl font-semibold text-slate-900">
          Persona Operations Center
        </h1>
        <p className="max-w-3xl text-base text-slate-600">
          Placeholder UI for iteration 0. This area will evolve into the primary
          workspace for persona creation, insights generation, and experiment
          tracking.
        </p>
      </header>

      <section className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">
              Active Persona Draft
            </h2>
            <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
              Draft
            </span>
          </div>
          <p className="mt-4 text-sm text-slate-600">
            No persona generated yet. Trigger the persona engine to synthesize
            inputs into a structured profile.
          </p>
          <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-sm text-slate-500">
            Waiting for LLM output...
          </div>
        </div>

        <aside className="flex flex-col gap-4">
          {[
            {
              title: "Insights Queue",
              value: "0 queued",
            },
            {
              title: "Active Experiments",
              value: "0 running",
            },
            {
              title: "Last Sync",
              value: "Not connected",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                {item.title}
              </p>
              <p className="mt-2 text-lg font-semibold text-slate-900">
                {item.value}
              </p>
            </div>
          ))}
        </aside>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="text-lg font-semibold text-slate-900">Next Steps</h2>
        <p className="mt-2 text-sm text-slate-600">
          Wire in data sources, configure NextAuth providers, and connect Prisma
          models once the backend requirements are locked.
        </p>
      </section>
    </main>
  );
}
