"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import type { ArcEnemy } from "@/data/enemies";
import { EnemyCard } from "./EnemyCard";

export function EnemyGallery({ enemies }: { enemies: ArcEnemy[] }) {
  const initialId = enemies[0]?.id ?? "";
  const [activeId, setActiveId] = useState(initialId);
  const [lightboxId, setLightboxId] = useState<string | null>(null);
  const cardRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    if (typeof window === "undefined" || !window.IntersectionObserver) {
      return;
    }

    const nodes = Object.values(cardRefs.current).filter(Boolean) as HTMLDivElement[];
    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-enemy-id");
            if (id) {
              setActiveId((prev) => (prev === id ? prev : id));
            }
          }
        });
      },
      { threshold: 0.45, rootMargin: "-10% 0px -55% 0px" }
    );

    nodes.forEach((node) => observer.observe(node));

    return () => observer.disconnect();
  }, [enemies]);

  const activeEnemy = useMemo(
    () => enemies.find((enemy) => enemy.id === activeId) ?? enemies[0],
    [activeId, enemies]
  );
  const lightboxEnemy = lightboxId
    ? enemies.find((enemy) => enemy.id === lightboxId) ?? null
    : null;

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(300px,0.85fr)]">
      <div className="space-y-6">
        {enemies.map((enemy) => (
          <EnemyCard
            key={enemy.id}
            ref={(node) => {
              cardRefs.current[enemy.id] = node;
            }}
            enemy={enemy}
            isActive={enemy.id === activeEnemy?.id}
            onHighlight={setActiveId}
            onRequestPreview={() => setLightboxId(enemy.id)}
          />
        ))}
      </div>

      {activeEnemy && (
        <aside className="relative hidden lg:block">
          <div className="sticky top-24 rounded-[36px] border border-white/15 bg-black/40 p-6 backdrop-blur-3xl">
            <div className="relative h-[420px] overflow-hidden rounded-[30px] border border-white/10">
              <Image
                src={activeEnemy.art}
                alt={`${activeEnemy.name} field capture`}
                fill
                sizes="(max-width: 1280px) 40vw, 420px"
                className="object-cover"
                priority={activeEnemy.threatLevel === "Cataclysmic"}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                <div>
                  <p className="text-xs uppercase tracking-[0.35em] text-white/60">Field Photo</p>
                  <p className="text-2xl font-semibold">{activeEnemy.name}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxId(activeEnemy.id)}
                  className="rounded-2xl border border-white/30 px-4 py-2 text-xs uppercase tracking-[0.35em] text-white/80 transition hover:border-white"
                >
                  Enlarge
                </button>
              </div>
            </div>
            <p className="mt-4 text-sm text-white/80">
              {activeEnemy.alias} · {activeEnemy.habitat}
            </p>
          </div>
        </aside>
      )}

      {lightboxEnemy && (
        <button
          type="button"
          onClick={() => setLightboxId(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          aria-label="Close field photo"
        >
          <div className="relative h-[80vh] w-full max-w-4xl overflow-hidden rounded-[40px] border border-white/20">
            <Image
              src={lightboxEnemy.art}
              alt={lightboxEnemy.name}
              fill
              sizes="100vw"
              className="object-cover"
            />
            <span className="absolute top-4 right-4 rounded-full border border-white/40 px-3 py-1 text-xs uppercase tracking-[0.4em] text-white/80">
              Tap to close
            </span>
          </div>
        </button>
      )}
    </div>
  );
}
