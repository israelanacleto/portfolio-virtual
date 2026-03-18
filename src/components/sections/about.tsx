'use client';

import Image from 'next/image';

import { useI18n } from '@/lib/i18n';
import { ABOUT } from '@/lib/constants';

export default function About() {
  const { t } = useI18n();

  return (
    <section id="about" className="section-padding">
      <div className="container">
        <h2 className="font-display font-weight-display mb-8 text-2xl md:text-3xl">
          {t.about.heading}
        </h2>
        <div className="grid gap-8 md:grid-cols-[1fr_auto]">
          <div className="space-y-4">
            {t.about.paragraphs.map((paragraph, i) => (
              <p key={i} className="text-muted-foreground leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="flex flex-col items-center gap-4">
            <Image
              src="/israel.jpeg"
              alt="Israel Batista"
              width={180}
              height={180}
              className="rounded-2xl object-cover"
              priority
            />
            <div className="flex gap-3">
              {ABOUT.images.map((item) => (
                <div
                  key={item.label}
                  className="flex size-12 items-center justify-center rounded-xl bg-muted text-xl"
                  aria-label={item.label}
                >
                  {item.emoji}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
