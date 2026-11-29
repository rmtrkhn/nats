import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { type Locale, getUi, localeHref } from "../../lib/i18n";

export function PrivacyPage({ locale }: { locale: Locale }) {
  const copy = getUi(locale).privacy;

  return (
    <>
      <SiteHeader locale={locale} />
      <main className="page prose">
        <p className="kicker">{copy.kicker}</p>
        <h1>{copy.title}</h1>
        {copy.sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.list ? (
              <ul>
                {section.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
            {section.afterList?.map((link) => (
              <p key={link.href}>
                {link.before}
                <a href={link.href} rel="noopener noreferrer" target="_blank">
                  {link.label}
                </a>
                {link.after}
              </p>
            ))}
          </section>
        ))}
        <p>
          <a href={localeHref(locale, "home")}>{copy.back}</a>
        </p>
      </main>
      <SiteFooter locale={locale} />
    </>
  );
}
