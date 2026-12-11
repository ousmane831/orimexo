"use client";

import Link from "next/link";
import { useId, useState, type KeyboardEvent } from "react";
import { cn } from "@/lib/cn";
import { buttonClass } from "@/components/ui/ButtonLink";

export type TabService = { title: string; mode: string; text: string; points: string[]; quoteHref: string };

/** Onglets des services d'un métier, avec le mode de commande de chacun (annexe A). */
export function ServiceTabs({ services, cta }: { services: TabService[]; cta: string }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const s = services[active];

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (active + (e.key === "ArrowRight" ? 1 : services.length - 1)) % services.length;
    setActive(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  };

  return (
    <div>
      {services.length > 1 && (
        <div role="tablist" onKeyDown={onKeyDown} className="flex flex-wrap border-b border-line">
          {services.map((svc, i) => (
            <button
              key={svc.title}
              id={`${id}-tab-${i}`}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-controls={`${id}-panel`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
              className={cn(
                "-mb-px min-h-14 border-b-2 px-5 text-sm font-medium transition-colors md:px-7",
                i === active ? "border-gold-deep text-bronze" : "border-transparent text-muted hover:text-ink",
              )}
            >
              {svc.title}
            </button>
          ))}
        </div>
      )}
      <div
        id={`${id}-panel`}
        role={services.length > 1 ? "tabpanel" : undefined}
        aria-labelledby={services.length > 1 ? `${id}-tab-${active}` : undefined}
        className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]"
      >
        <div key={active} className="rise">
          <p className="inline-block border border-gold-deep/50 px-3.5 py-1.5 text-[0.7rem] font-medium tracking-[0.2em] text-bronze uppercase">
            {s.mode}
          </p>
          <h3 className="mt-6 font-display text-[clamp(2.2rem,3.4vw,3rem)] leading-[1.08] font-normal">{s.title}</h3>
          <p className="mt-5 max-w-2xl text-[1.02rem] leading-8 text-ink-soft">{s.text}</p>
          <ul className="mt-8 grid gap-x-10 gap-y-3 sm:grid-cols-2">
            {s.points.map((p) => (
              <li key={p} className="flex gap-3 leading-7">
                <span aria-hidden="true" className="text-gold-deep">—</span>
                {p}
              </li>
            ))}
          </ul>
        </div>
        <aside className="self-start bg-night p-8 text-ivory md:p-10">
          <p className="font-display text-[1.9rem] leading-tight">{s.title}</p>
          <p className="mt-2 text-sm tracking-[0.12em] text-gold uppercase">{s.mode}</p>
          <Link href={s.quoteHref} className={buttonClass("gold", "mt-8 w-full")}>
            {cta}
          </Link>
          <p className="mt-4 text-center text-xs text-on-night-muted">Wave · Orange Money · Free Money · Visa · Mastercard</p>
        </aside>
      </div>
    </div>
  );
}
