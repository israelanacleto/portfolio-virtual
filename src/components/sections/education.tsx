'use client';

import { useI18n } from '@/lib/i18n';
import { EDUCATION } from '@/lib/constants';

export default function Education() {
  const { t } = useI18n();

  return (
    <section id="education" className="section-padding">
      <div className="container">
        <h2 className="font-display font-weight-display mb-8 text-2xl md:text-3xl">
          {t.education.heading}
        </h2>
        <ul className="space-y-8">
          {EDUCATION.map((edu, idx) => {
            const translated = t.education.items[idx];
            return (
              <li key={edu.institution}>
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="font-display font-semibold text-lg">
                      {edu.institution}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {translated?.degree ?? edu.degree}
                    </p>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {edu.period}
                  </span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {translated?.description ?? edu.description}
                </p>
                <p className="mt-1 text-xs text-muted-foreground/70">
                  {edu.location}
                </p>
              </li>
            );
          })}
        </ul>

        <div className="mt-12">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
            {t.education.languagesHeading}
          </h3>
          <div className="flex flex-wrap gap-3">
            {t.education.languages.map((lang) => (
              <div
                key={lang.language}
                className="rounded-lg border border-border bg-muted/50 px-4 py-2"
              >
                <p className="text-sm font-medium">{lang.language}</p>
                <p className="text-xs text-muted-foreground">{lang.level}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
