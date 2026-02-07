import { aggressionStates } from "@/data/fieldNotes";

export function AggressionLegend() {
  return (
    <section className="rounded-[32px] border border-white/15 bg-slate-950/70 p-8 xl:p-12 backdrop-blur-2xl">
      <p className="text-xs uppercase tracking-[0.4em] text-white/70">Aggression Spectrum</p>
      <h2 className="text-2xl font-semibold text-white">Scanner Color Codes</h2>
      <p className="mt-2 text-sm text-white/80">
        ARC scanners broadcast mood swings through light. Raiders treat the colors like storm fronts—predict them, or get erased.
      </p>
      <div className="mt-8 flex flex-col gap-6">
        {aggressionStates.map((state, index) => (
          <article key={state.color} className="flex items-start gap-4">
            <div className="flex flex-col items-center">
              <span className={`relative flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br ${state.swatch}`}>
                <span className={`absolute inset-0 rounded-full ${state.border}`} />
              </span>
              {index < aggressionStates.length - 1 && (
                <span className={`mt-2 h-14 w-[2px] ${state.line}`} aria-hidden />
              )}
            </div>
            <div className="flex-1 rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.35em] text-white/60">{state.title}</p>
              <p className="mt-2 text-sm text-white/85">{state.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
