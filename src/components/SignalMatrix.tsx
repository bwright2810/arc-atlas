import { signalWeb } from "@/data/fieldNotes";

export function SignalMatrix() {
  return (
    <section className="rounded-[32px] border border-white/10 bg-slate-950/70 p-6 backdrop-blur-xl">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-white/70">Behavioral Web</p>
          <h2 className="text-2xl font-semibold text-white">Invasive Superorganism Notes</h2>
        </div>
        <p className="max-w-2xl text-sm text-white/80">
          Field teams treat ARC as a living ecology. Every machine triggers another—understand the cascade and you can break the chorus before it harmonizes.
        </p>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {signalWeb.map((node) => (
          <article key={node.title} className="rounded-3xl border border-white/5 bg-gradient-to-b from-white/5 to-transparent p-5">
            <p className="text-xs uppercase tracking-[0.35em] text-white/60">{node.title}</p>
            <p className="mt-3 text-sm text-white/85">{node.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
