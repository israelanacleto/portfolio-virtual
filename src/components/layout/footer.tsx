'use client';

import Link from 'next/link';
import { Github, Linkedin, Mail } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { useI18n } from '@/lib/i18n';
import { SITE_CONFIG, SOCIAL_LINKS } from '@/lib/constants';

const socialItems = [
  { icon: Github, href: SOCIAL_LINKS.github, label: 'GitHub' },
  { icon: Linkedin, href: SOCIAL_LINKS.linkedin, label: 'LinkedIn' },
  { icon: Mail, href: SOCIAL_LINKS.email, label: 'Email' },
];

export default function Footer() {
  const { t } = useI18n();

  return (
    <footer className="border-t border-border/40">
      <div className="container flex flex-col items-center justify-between gap-4 py-8 md:flex-row">
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} {SITE_CONFIG.name}.{' '}
          {t.footer.rights}
        </p>
        <div className="flex items-center gap-1">
          {socialItems.map((item) => (
            <Button
              key={item.label}
              variant="ghost"
              size="icon-sm"
              asChild
              tooltip={item.label}
            >
              <Link
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
              >
                <item.icon className="size-4" />
              </Link>
            </Button>
          ))}
        </div>
      </div>
    </footer>
  );
}
