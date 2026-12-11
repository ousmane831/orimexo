import type { ReactNode } from "react";

/** En-tête commun des pages intérieures. */
export function PageHero({ eyebrow, title, lead, children }: { eyebrow: string; title: string; lead?: string; children?: ReactNode }) {
  return (
    <section className="mx-auto max-w-[86rem] px-5 pt-16 pb-16 md:px-10 md:pt-24 md:pb-20">
      <p className="rise eyebrow text-bronze">{eyebrow}</p>
      <h1 className="rise rise-delay-1 mt-6 max-w-5xl font-display text-[clamp(2.6rem,5.4vw,5rem)] leading-[1.03] font-normal">
        {title}
      </h1>
      {lead && <p className="rise rise-delay-2 mt-7 max-w-3xl text-[1.05rem] leading-8 text-ink-soft">{lead}</p>}
      {children}
    </section>
  );
}

/** Grille de blocs titre + texte, numérotés. */
export function BlockGrid({ items, columns = 3 }: { items: { title: string; text: string }[]; columns?: 2 | 3 }) {
  return (
    <ol className={`grid gap-x-10 gap-y-12 sm:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : ""}`}>
      {items.map((b, i) => (
        <li key={b.title} className="reveal border-t border-ink pt-6">
          <p className="font-brand text-xs text-bronze">{String(i + 1).padStart(2, "0")}</p>
          <h3 className="mt-3 font-display text-[1.9rem] leading-tight font-medium">{b.title}</h3>
          <p className="mt-3 leading-7 text-ink-soft">{b.text}</p>
        </li>
      ))}
    </ol>
  );
}
