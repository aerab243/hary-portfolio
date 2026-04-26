import type { Metadata } from 'next';
import { Instrument_Serif, Syne, DM_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-display',
  display: 'swap',
});

const syne = Syne({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-heading',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-body',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Hary | Community Manager & Designer',
  description: 'Portfolio de Community Manager et Designer. Je transforme des communautés en ambassadeurs et crée des visuels qui arrêtent le scroll.',
  keywords: ['Community Manager', 'Designer', 'Portfolio', 'Social Media', 'Branding'],
  authors: [{ name: 'Hary' }],
  openGraph: {
    title: 'Hary | Community Manager & Designer',
    description: 'Je transforme des communautés en ambassadeurs et crée des visuels qui arrêtent le scroll.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hary | Community Manager & Designer',
    description: 'Je transforme des communautés en ambassadeurs et crée des visuels qui arrêtent le scroll.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      className={`${instrumentSerif.variable} ${syne.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
