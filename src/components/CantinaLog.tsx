import { cantinaRoster } from "@/data/fieldNotes";

export function CantinaLog() {
  return (
    <section className="rounded-[32px] border border-white/10 bg-gradient-to-br from-slate-900/80 to-purple-900/40 p-6 backdrop-blur-xl">
      <p className="text-xs uppercase tracking-[0.4em] text-white/70">Speranza Support</p>
      <h2 className="text-2xl font-semibold text-white">Cantina Briefing Roster</h2>
      <ul className="mt-6 grid gap-4 md:grid-cols-3">
        {cantinaRoster.map((member) => (
          <li key={member.name} className="rounded-3xl border border-white/15 bg-black/40 p-4">
            <p className="text-sm uppercase tracking-[0.3em] text-white/60">{member.role}</p>
            <h3 className="text-lg font-semibold text-white">{member.name}</h3>
            <p className="mt-2 text-sm text-white/80">{member.note}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
