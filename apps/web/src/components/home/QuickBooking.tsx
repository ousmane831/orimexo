import Link from "next/link";
import { href, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/fr";
import { metiers } from "@/content/metiers";
import { ArrowIcon } from "@/components/ui/ButtonLink";

/**
 * Barre « votre besoin en trente secondes ».
 * Simple formulaire GET vers /devis : il fonctionne sans JavaScript et pré-remplit la demande.
 * Au lot 2, il ouvrira la réservation immédiate avec le prix calculé.
 */
export function QuickBooking({ lang, t }: { lang: Locale; t: Dictionary["home"]["booking"] }) {
  const field = "flex min-w-0 flex-col gap-1.5 px-6 py-4";
  const label = "text-[0.68rem] font-medium tracking-[0.2em] text-gold uppercase";
  const input =
    "w-full min-h-8 bg-transparent text-[0.95rem] font-medium text-ivory placeholder:text-on-night-muted focus:outline-none [color-scheme:dark]";

  return (
    <div>
      <p className="eyebrow mb-3 text-muted">{t.label}</p>
      <form
        action={href(lang, "/devis")}
        method="get"
        className="grid border border-gold/35 bg-night text-ivory shadow-[0_30px_80px_-30px_rgb(14_13_12/0.6)] md:grid-cols-[1.4fr_1fr_1.2fr_auto]"
      >
        <label className={`${field} border-b border-night-line md:border-r md:border-b-0`}>
          <span className={label}>{t.service}</span>
          <select name="service" className={`${input} cursor-pointer`} defaultValue="mobility~0">
            {metiers.map((m) => (
              <optgroup key={m.slug} label={m.name} className="bg-night">
                {m.services.map((s, i) => (
                  <option key={i} value={`${m.slug}~${i}`} className="bg-night">
                    {s.title[lang]}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>
        <label className={`${field} border-b border-night-line md:border-r md:border-b-0`}>
          <span className={label}>{t.date}</span>
          <input type="date" name="date" className={input} />
        </label>
        <label className={`${field} border-b border-night-line md:border-b-0`}>
          <span className={label}>{t.place}</span>
          <input type="text" name="lieu" autoComplete="street-address" placeholder={t.placePlaceholder} className={input} />
        </label>
        <button
          type="submit"
          className="bg-gold-gradient flex min-h-16 items-center justify-center gap-3 px-9 text-xs font-semibold tracking-[0.16em] text-night uppercase transition-[filter] hover:brightness-105"
        >
          {t.submit}
          <ArrowIcon />
        </button>
      </form>
      <div className="mt-4 flex flex-wrap justify-between gap-x-8 gap-y-2 text-[0.8rem] text-muted">
        <p>{t.note}</p>
        <Link href={href(lang, "/devis")} className="font-medium text-bronze hover:underline">
          {t.custom} →
        </Link>
      </div>
    </div>
  );
}
