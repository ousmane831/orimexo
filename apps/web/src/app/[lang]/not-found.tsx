import { href } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { ButtonLink } from "@/components/ui/ButtonLink";

export default async function NotFound() {
  const { t, locale } = await getDictionary();
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-[86rem] flex-col items-start justify-center px-5 py-24 md:px-10">
      <p className="font-display text-[8rem] leading-none text-gold-gradient">404</p>
      <h1 className="mt-6 max-w-2xl font-display text-[2.6rem] leading-tight font-normal">{t.notFound.title}</h1>
      <ButtonLink href={href(locale)} className="mt-10" arrow>
        {t.notFound.cta}
      </ButtonLink>
    </section>
  );
}
