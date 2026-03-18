'use client';

import Link from 'next/link';
import { ArrowDown, Mail } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { useI18n } from '@/lib/i18n';
import { SOCIAL_LINKS } from '@/lib/constants';

export default function Hero() {
  const { t } = useI18n();

  return (
    <section className="hero-padding">
      <div className="container">
        <div className="max-w-2xl space-y-6">
          <h1 className="font-display font-weight-display text-4xl tracking-tight md:text-5xl lg:text-6xl">
            {t.hero.greeting}
          </h1>
          <p className="text-lg text-muted-foreground md:text-xl">
            {t.hero.tagline}
          </p>
          <div className="flex items-center gap-3">
            <Button asChild>
              <Link href={SOCIAL_LINKS.email}>
                <Mail className="size-4" />
                israelanacleto@icloud.com
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="#about">
                <ArrowDown className="size-4" />
                {t.hero.learnMore}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
