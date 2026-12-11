import { NAV_LINKS } from "@/lib/site-data";
import { LocaleLink, useTranslation } from "@/lib/i18n";
import { getLegalContent } from "@/lib/legal";

export function Footer() {
  const { t, locale } = useTranslation();
  const legal = getLegalContent(locale);

  return (
    <footer className="brand-footer site-footer-corporate relative z-10 shrink-0 border-t border-border">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8 lg:py-12">
        <div className="sm:col-span-2 lg:col-span-1">
          <img
            src="/model-oils/images/logo-main-2026-v2.png"
            alt="MODEL GRUP"
            width={1536}
            height={1024}
            className="h-16 w-auto object-contain lg:h-20"
          />
        </div>

        <nav aria-label={t.footer.company}>
          <h2 className="font-display text-sm font-bold uppercase tracking-wider text-foreground">
            {t.footer.company}
          </h2>
          <ul className="mt-4 grid gap-2 text-sm text-muted-foreground">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <LocaleLink
                  to={link.to}
                  className="inline-flex py-1 transition-colors hover:text-primary"
                >
                  {t.nav[link.key]}
                </LocaleLink>
              </li>
            ))}
          </ul>
        </nav>

      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-center text-xs text-muted-foreground sm:flex-row sm:px-6 sm:text-start lg:px-8">
          <p>
            © {new Date().getFullYear()} MODEL GRUP. {t.footer.rights}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:justify-end">
            <LocaleLink to="/privacy" className="transition-colors hover:text-primary">
              {legal.labels.privacy}
            </LocaleLink>
            <LocaleLink to="/kvkk" className="transition-colors hover:text-primary">
              {legal.labels.kvkk}
            </LocaleLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
