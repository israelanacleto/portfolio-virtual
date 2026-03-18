'use client';

import Link from 'next/link';
import { Github, Linkedin, Mail } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { useI18n } from '@/lib/i18n';
import { SOCIAL_LINKS } from '@/lib/constants';

export default function Contact() {
  const { t } = useI18n();

  return (
    <section id="contact" className="section-padding">
      <div className="container">
        <h2 className="font-display font-weight-display mb-4 text-2xl md:text-3xl">
          {t.contact.heading}
        </h2>
        <p className="mb-8 max-w-lg text-muted-foreground leading-relaxed">
          {t.contact.description}
        </p>
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <Link href={SOCIAL_LINKS.email}>
              <Mail className="size-4" />
              {t.contact.sendEmail}
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="size-4" />
              GitHub
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin className="size-4" />
              LinkedIn
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
