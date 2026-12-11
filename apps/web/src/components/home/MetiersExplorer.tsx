"use client";

import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { ArrowIcon, buttonClass } from "@/components/ui/ButtonLink";
import { PhotoPlaceholder } from "@/components/ui/PhotoPlaceholder";

export type ExplorerItem = {
  slug: string;
  code: string;
  name: string;
  promise: string;
  prestations: string;
  clients: string;
  photo: string;
  href: string;
};

/** Liste des sept métiers : survol ou focus met à jour le panneau de détail. */
export function MetiersExplorer({
  items,
  labels,
}: {
  items: ExplorerItem[];
  labels: { for: string; discover: string; quote: string; quoteHref: string };
}) {
  const [active, setActive] = useState(2);
  const m = items[active];

  return (
    <div className="mt-4 grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
      <ol className="border-t border-line">
        {items.map((item, i) => (
          <li key={item.slug} className="border-b border-line">
            <Link
              href={item.href}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              aria-describedby={i === active ? "metier-detail" : undefined}
              className={cn(
                "group grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-5 transition-colors duration-300 md:py-6",
                i === active ? "text-bronze" : "text-ink",
              )}
            >
              <span className="font-brand text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <span className="block font-display text-[1.75rem] leading-tight md:text-[2rem]">{item.name}</span>
                <span className="mt-1 block text-sm text-muted lg:hidden">{item.promise}</span>
              </span>
              <ArrowIcon
                className={cn(
                  "size-5 transition-transform duration-500 ease-out-soft",
                  i === active ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0 group-hover:opacity-60",
                )}
              />
            </Link>
          </li>
        ))}
      </ol>

      <div id="metier-detail" className="hidden lg:block">
        <div className="sticky top-28 overflow-hidden bg-night text-ivory">
          <PhotoPlaceholder key={m.slug} label={m.photo} tone="dark" className="rise aspect-[16/10]" />
          <div key={`t-${m.slug}`} className="rise p-9">
            <p className="font-brand text-xs tracking-[0.3em] text-gold">ORIMEXO {m.code}</p>
            <p className="mt-4 font-display text-[2.4rem] leading-[1.1]">{m.promise}</p>
            <p className="mt-4 leading-7 text-on-night">{m.prestations}.</p>
            <p className="mt-2 text-sm text-on-night-muted">
              {labels.for} : {m.clients.toLowerCase()}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={m.href} className={buttonClass("outline-light")}>
                {labels.discover}
              </Link>
              <Link href={`${labels.quoteHref}?metier=${m.slug}`} className={buttonClass("gold")}>
                {labels.quote}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
