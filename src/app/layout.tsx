import type { Metadata } from 'next';
import { Funnel_Sans } from 'next/font/google';

import ThemeProvider from '@/components/ui/theme-provider';
import { TooltipProvider } from '@/components/ui/tooltip';
import { SITE_CONFIG } from '@/lib/constants';
import { I18nProvider } from '@/lib/i18n';

import './globals.css';

const funnelSans = Funnel_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-funnel-sans',
});

export const metadata: Metadata = {
  title: SITE_CONFIG.title,
  description: SITE_CONFIG.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${funnelSans.variable} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <I18nProvider>
            <TooltipProvider>{children}</TooltipProvider>
          </I18nProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
