import { loreTimeline } from "@/data/fieldNotes";

export function FieldTimeline() {
  return (
    <section className="rounded-[32px] border border-white/10 bg-slate-900/60 p-6 backdrop-blur-xl">
      <p className="text-xs uppercase tracking-[0.4em] text-white/70">Continuum</p>
      <h2 className="text-2xl font-semibold text-white">Rust Belt Logbook</h2>
      <div className="mt-8 space-y-6">
        {loreTimeline.map((entry, index) => (
          <article key={entry.era} className="relative rounded-3xl border border-white/10 bg-black/30 p-5">
            <span className="absolute -left-4 top-5 h-8 w-8 rounded-full border border-white/20 bg-slate-950 text-center text-sm font-semibold text-white/80">
              {index + 1}
            </span>
            <h3 className="text-lg font-semibold text-white">{entry.era}</h3>
            <p className="mt-2 text-sm text-white/80">{entry.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
