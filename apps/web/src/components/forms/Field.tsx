import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const control =
  "w-full min-h-13 border bg-white/80 px-4 py-3 text-[0.95rem] text-ink placeholder:text-muted/80 transition-colors focus:border-ink focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-deep";

type Common = { label: string; name: string; error?: string };

export function TextField({ label, name, error, className, ...props }: Common & InputHTMLAttributes<HTMLInputElement>) {
  const id = `f-${name}`;
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-[0.72rem] font-semibold tracking-[0.14em] text-ink-soft uppercase">
        {label}
      </label>
      <input
        id={id}
        name={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-err` : undefined}
        className={cn(control, error ? "border-[#a3261b]" : "border-line")}
        {...props}
      />
      {error && <p id={`${id}-err`} className="text-sm text-[#a3261b]">{error}</p>}
    </div>
  );
}

export function TextArea({ label, name, error, className, ...props }: Common & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const id = `f-${name}`;
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-[0.72rem] font-semibold tracking-[0.14em] text-ink-soft uppercase">
        {label}
      </label>
      <textarea
        id={id}
        name={name}
        rows={5}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-err` : undefined}
        className={cn(control, "resize-y", error ? "border-[#a3261b]" : "border-line")}
        {...props}
      />
      {error && <p id={`${id}-err`} className="text-sm text-[#a3261b]">{error}</p>}
    </div>
  );
}

/** Case d'accord au traitement des données (loi 2008-12, § 16.1). */
export function ConsentField({ label, error }: { label: string; error?: string }) {
  return (
    <div>
      <label className="flex cursor-pointer items-start gap-3 text-sm leading-6 text-ink-soft">
        <input
          type="checkbox"
          name="consent"
          required
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "f-consent-err" : undefined}
          className="mt-0.5 size-5 shrink-0 accent-[#8a5a06]"
        />
        {label}
      </label>
      {error && <p id="f-consent-err" className="mt-2 text-sm text-[#a3261b]">{error}</p>}
    </div>
  );
}

/** Champ invisible anti-robots. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}
