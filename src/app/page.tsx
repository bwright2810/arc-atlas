import Image from "next/image";
import { arcEnemies } from "@/data/enemies";
import type { ArcEnemy } from "@/data/enemies";
import { AggressionLegend } from "@/components/AggressionLegend";
import { SignalMatrix } from "@/components/SignalMatrix";
import { FieldTimeline } from "@/components/FieldTimeline";
import { CantinaLog } from "@/components/CantinaLog";
import { EnemyGallery } from "@/components/EnemyGallery";

const matriarch = arcEnemies.find((enemy) => enemy.id === "matriarch");
const threatRank: Record<ArcEnemy["threatLevel"], number> = {
  Moderate: 0,
  Elevated: 1,
  Severe: 2,
  Cataclysmic: 3,
};
const orderedEnemies = [...arcEnemies].sort(
  (a, b) => threatRank[a.threatLevel] - threatRank[b.threatLevel]
);

export default function Home() {
  return (
    <main className="page-shell space-y-12">
      <section className="relative overflow-hidden rounded-[40px] border border-white/15 bg-black/40 p-10">
        <div className="absolute inset-0">
          <Image
            src={matriarch?.art ?? "/assets/images/matriarch.webp"}
            alt="Matriarch canopy"
            fill
            sizes="100vw"
            className="object-cover opacity-25"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent" />
        </div>
        <div className="relative z-10 grid gap-10 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="flex flex-col gap-6">
            <p className="hero-kicker text-amber-200">National Geographic Field Log · 07 Feb 2026</p>
            <h1 className="text-5xl leading-tight text-white">
              ARC Field Atlas: Documenting the invasive superorganism overrunning the Rust Belt.
            </h1>
            <p className="text-lg text-white/85">
              Embedded correspondent <strong>Dr. Liora Vass</strong> shadowed Speranza raiders across Acerra Spaceport, Stella
              Montis ridgelines, Blue Gate wetlands, and the slag shadow of Alcatara Dam. This atlas fuses ethnography,
              salvaged schematics, and battlefield telemetry to decode ARC ecologies before they silence another settlement.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  label: "Survey Biomes",
                  value: "Acerra · Stella Montis · Blue Gate · Alcatara",
                },
                {
                  label: "Method",
                  value: "Staged raids + recovered schematics",
                },
                {
                  label: "Field Ethos",
                  value: "Treat ARC as wildlife with trophic roles",
                },
                {
                  label: "Observer",
                  value: "Dr. Vass · Speranza Zoological Survey",
                },
              ].map((stat) => (
                <article key={stat.label} className="rounded-[24px] border border-white/20 bg-black/50 p-4">
                  <p className="text-xs uppercase tracking-[0.4em] text-white/60">{stat.label}</p>
                  <p className="mt-2 text-sm text-white">{stat.value}</p>
                </article>
              ))}
            </div>
          </div>
          <AggressionLegend />
        </div>
      </section>

      <SignalMatrix />

      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-white/70">Species Profiles</p>
            <h2 className="text-3xl text-white">ARC Raider Field Cards</h2>
          </div>
          <p className="max-w-xl text-sm text-white/80">
            Threat tiers are ranked by how frequently they convert raids into extraction failures. Cross-reference iconography with
            the gallery images raiders load into HUD overlays during operations.
          </p>
        </div>
        <EnemyGallery enemies={orderedEnemies} />
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <FieldTimeline />
        <CantinaLog />
      </div>
    </main>
  );
}
