'use client';

import { useI18n } from '@/lib/i18n';
import { EXPERIENCE } from '@/lib/constants';

export default function Experience() {
  const { t } = useI18n();

  return (
    <section id="experience" className="section-padding">
      <div className="container">
        <h2 className="font-display font-weight-display mb-8 text-2xl md:text-3xl">
          {t.experience.heading}
        </h2>
        <ul className="space-y-10">
          {EXPERIENCE.map((job, idx) => {
            const translated = t.experience.jobs[idx];
            return (
              <li key={`${job.company}-${job.period}`}>
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="font-display font-semibold text-lg">
                      {job.company}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {translated?.role ?? job.role}
                    </p>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {translated?.period ?? job.period}
                  </span>
                </div>
                <ul className="mt-3 space-y-2">
                  {(translated?.highlights ?? job.highlights).map(
                    (highlight, i) => (
                      <li
                        key={i}
                        className="text-sm text-muted-foreground leading-relaxed before:mr-2 before:text-foreground/30 before:content-['\u2013']"
                      >
                        {highlight}
                      </li>
                    ),
                  )}
                </ul>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
