'use client';

import { useI18n } from '@/lib/i18n';
import { SKILLS } from '@/lib/constants';

export default function Skills() {
  const { t } = useI18n();

  const skillCategories = [
    { label: t.skills.categories.backend, items: SKILLS.backend },
    { label: t.skills.categories.frontend, items: SKILLS.frontend },
    { label: t.skills.categories.data, items: SKILLS.data },
    { label: t.skills.categories.devops, items: SKILLS.devops },
    { label: t.skills.categories.other, items: SKILLS.other },
  ];

  return (
    <section id="skills" className="section-padding">
      <div className="container">
        <h2 className="font-display font-weight-display mb-8 text-2xl md:text-3xl">
          {t.skills.heading}
        </h2>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category) => (
            <div key={category.label}>
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-foreground">
                {category.label}
              </h3>
              <ul className="space-y-1.5">
                {category.items.map((skill) => (
                  <li key={skill} className="text-sm text-muted-foreground">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
