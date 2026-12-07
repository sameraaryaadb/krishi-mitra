import type { Metadata } from 'next';
import { DM_Sans, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import { DemoStateProvider } from '@/components/DemoStateProvider';
import { AppShell } from '@/components/AppShell';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'NammaKrishi Farmer Dashboard Demo',
  description:
    'Demo agricultural workspace for Kolar tomato and Mandya ragi farms with mandi prices, fertilizer plans, irrigation conditions, and crop doctor guidance.',
  openGraph: {
    title: 'NammaKrishi Farmer Dashboard Demo',
    description:
      'Demo agricultural workspace for Kolar tomato and Mandya ragi farms with mandi prices, fertilizer plans, irrigation conditions, and crop doctor guidance.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NammaKrishi Farmer Dashboard Demo',
    description:
      'Demo agricultural workspace for Kolar tomato and Mandya ragi farms with mandi prices, fertilizer plans, irrigation conditions, and crop doctor guidance.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body suppressHydrationWarning className="min-h-dvh bg-[#F6F8F5] text-[#132419]">
        <DemoStateProvider>
          <AppShell>{children}</AppShell>
        </DemoStateProvider>
      </body>
    </html>
  );
}
