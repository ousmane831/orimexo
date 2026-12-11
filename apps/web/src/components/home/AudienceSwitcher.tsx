"use client";

import Link from "next/link";
import { useId, useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/cn";
import { buttonClass } from "@/components/ui/ButtonLink";

type Item = { label: string; text: string; cta: string; href: string };

/** « Vous êtes… » : oriente chaque profil de visiteur vers le bon parcours. */
export function AudienceSwitcher({ label, items }: { label: string; items: Item[] }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const current = items[active];

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (active + (e.key === "ArrowRight" ? 1 : items.length - 1)) % items.length;
    setActive(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  };

  return (
    <div>
      <p id={`${id}-label`} className="eyebrow mb-4 text-muted">{label}</p>
      <div role="tablist" aria-labelledby={`${id}-label`} onKeyDown={onKeyDown} className="flex flex-wrap gap-2">
        {items.map((item, i) => (
          <button
            key={item.label}
            id={`${id}-tab-${i}`}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls={`${id}-panel`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={cn(
              "min-h-11 rounded-full border px-5 text-[0.8rem] font-medium transition-colors duration-300",
              i === active ? "border-ink bg-ink text-ivory" : "border-line text-ink hover:border-ink",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${active}`}
        className="mt-4 flex flex-wrap items-center justify-between gap-5 border border-line bg-white/70 p-6 md:p-7"
      >
        <p key={active} className="rise min-w-0 flex-[1_1_16rem] font-display text-2xl leading-snug">
          {current.text}
        </p>
        <Link href={current.href} className={buttonClass("gold", "shrink-0")}>
          {current.cta}
        </Link>
      </div>
    </div>
  );
}
