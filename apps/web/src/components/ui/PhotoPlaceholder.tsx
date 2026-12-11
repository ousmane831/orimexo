import { cn } from "@/lib/cn";

/**
 * Emplacement d'une photo pas encore livrée (la production photo est hors périmètre, § 2.2).
 * Affiche la description de la photo attendue ; à remplacer par next/image à la livraison.
 */
export function PhotoPlaceholder({
  label,
  tone = "light",
  className,
}: {
  label: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "relative flex items-end overflow-hidden p-6",
        tone === "dark"
          ? "bg-[radial-gradient(120%_80%_at_70%_15%,#3a2a0e_0%,#17130d_55%,#0e0d0c_100%)] text-on-night-muted"
          : "bg-[linear-gradient(160deg,#e9e0cd,#cfc2a8)] text-ink-soft",
        className,
      )}
    >
      <svg
        className="pointer-events-none absolute -right-16 -top-16 size-72 opacity-[0.14]"
        viewBox="0 0 100 100"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="6" strokeDasharray="200 60" />
      </svg>
      <span className="relative text-[0.7rem] tracking-[0.22em] uppercase">{label}</span>
    </div>
  );
}
