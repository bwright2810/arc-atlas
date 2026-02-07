'use client';

import { forwardRef } from "react";
import Image from "next/image";
import type { ArcEnemy } from "@/data/enemies";

const threatStyles: Record<ArcEnemy["threatLevel"], {
  ring: string;
  accent: string;
  chip: string;
  chipText: string;
}> = {
  Moderate: {
    ring: "ring-emerald-400/30",
    accent: "from-emerald-300/50 via-emerald-500/20 to-transparent",
    chip: "border-emerald-300/60",
    chipText: "text-emerald-50",
  },
  Elevated: {
    ring: "ring-amber-400/40",
    accent: "from-amber-300/70 via-amber-500/30 to-transparent",
    chip: "border-amber-300/50",
    chipText: "text-amber-50",
  },
  Severe: {
    ring: "ring-rose-400/45",
    accent: "from-rose-400/80 via-rose-600/30 to-transparent",
    chip: "border-rose-300/60",
    chipText: "text-rose-50",
  },
  Cataclysmic: {
    ring: "ring-fuchsia-500/45",
    accent: "from-fuchsia-400/70 via-purple-700/40 to-transparent",
    chip: "border-fuchsia-300/60",
    chipText: "text-fuchsia-50",
  },
};

type EnemyCardProps = {
  enemy: ArcEnemy;
  isActive?: boolean;
  onHighlight?: (id: string) => void;
  onRequestPreview?: () => void;
};

export const EnemyCard = forwardRef<HTMLDivElement, EnemyCardProps>(
  ({ enemy, isActive, onHighlight, onRequestPreview }, ref) => {
    const palette = threatStyles[enemy.threatLevel];

    return (
      <article
        ref={ref}
        data-enemy-id={enemy.id}
        tabIndex={0}
        onFocus={() => onHighlight?.(enemy.id)}
        onMouseEnter={() => onHighlight?.(enemy.id)}
        className={`group relative overflow-hidden rounded-[32px] border border-white/5 bg-slate-950/70 p-7 shadow-[0_40px_120px_-60px_rgba(0,0,0,1)] backdrop-blur-2xl transition duration-300 ring-4 ring-offset-2 ring-offset-slate-950 ${palette.ring} ${
          isActive ? "scale-[1.015]" : "opacity-90"
        }`}
      >
        <div
          className={`pointer-events-none absolute inset-y-7 left-3 w-1 rounded-full bg-gradient-to-b ${palette.accent} blur-sm`}
        />
        <div className="absolute inset-0">
          <Image
            src={enemy.art}
            alt={`${enemy.name} portrait`}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover opacity-30 transition duration-500 group-hover:opacity-50 group-hover:scale-105"
            priority={enemy.threatLevel === "Cataclysmic"}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-slate-950/70 to-slate-950" />
        </div>

        <div className="relative z-10 flex flex-col gap-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.35em] text-white/60">{enemy.alias}</p>
              <h3 className="text-3xl font-semibold tracking-tight text-white">{enemy.name}</h3>
              <div className="flex flex-wrap gap-3 text-sm text-white/75">
                <span>
                  {enemy.size} — {enemy.classification}
                </span>
                <span>{enemy.armored ? "Armored" : "Unarmored"}</span>
                <span>{enemy.xp}</span>
              </div>
            </div>
            <div className="text-right text-sm text-white/70">
              <p className="text-xs uppercase tracking-[0.35em] text-white/50">Habitat</p>
              <p className="text-base text-white/85">{enemy.habitat}</p>
            </div>
          </div>

          <p className="text-base italic leading-relaxed text-white/80">{enemy.flavor}</p>

          <div className="flex items-center gap-4">
            <div className="relative h-16 w-16 overflow-hidden rounded-2xl border border-white/15 bg-black/60 p-2">
              <Image
                src={enemy.icon}
                alt={`${enemy.name} icon`}
                fill
                sizes="64px"
                className="object-contain"
              />
            </div>
            <p className="text-base text-white/85">{enemy.behavior}</p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-white/55">Tactics</p>
              <ul className="mt-3 space-y-2 text-base text-white/90">
                {enemy.tactics.map((item, index) => (
                  <li key={`${enemy.id}-tactic-${index}`} className="flex gap-2">
                    <span className="mt-1 h-1 w-6 shrink-0 bg-white/35" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-white/55">Countermeasures</p>
              <ul className="mt-3 space-y-2 text-base text-white/90">
                {enemy.countermeasures.map((item, index) => (
                  <li key={`${enemy.id}-counter-${index}`} className="flex gap-2">
                    <span className="mt-1 h-1 w-6 shrink-0 bg-white/35" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 text-xs text-white/70">
            <span
              className={`rounded-full border px-3 py-1 uppercase tracking-[0.35em] text-white/80 ${palette.chip} ${palette.chipText}`}
            >
              {enemy.threatLevel}
            </span>
            {enemy.signalLink && (
              <span className="rounded-full border border-white/15 px-3 py-1 text-[11px]">
                {enemy.signalLink}
              </span>
            )}
          </div>

          <div className="border-t border-white/10 pt-4 text-sm text-white/70">
            <p className="text-xs uppercase tracking-[0.35em] text-white/50">Loot Yield</p>
            <p className="mt-2 text-base text-white/85">{enemy.loot.join(" · ")}</p>
          </div>

          <div className="flex items-center justify-between">
            <p className="text-xs uppercase tracking-[0.35em] text-white/50">Signal File</p>
            <button
              type="button"
              onClick={onRequestPreview}
              className={`rounded-2xl border px-5 py-2 text-sm uppercase tracking-[0.35em] text-white/85 transition hover:border-white/70 ${palette.chip}`}
            >
              Field Photo
            </button>
          </div>
        </div>
      </article>
    );
  }
);

EnemyCard.displayName = "EnemyCard";
