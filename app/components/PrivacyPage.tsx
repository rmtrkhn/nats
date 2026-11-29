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
            {"paragraphs" in section
              ? section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))
              : null}
            {"list" in section ? (
              <ul>
                {section.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
            {"afterList" in section
              ? section.afterList.map((link) => (
                  <p key={link.href}>
                    {link.before}
                    <a href={link.href} rel="noopener noreferrer" target="_blank">
                      {link.label}
                    </a>
                    {link.after}
                  </p>
                ))
              : null}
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
