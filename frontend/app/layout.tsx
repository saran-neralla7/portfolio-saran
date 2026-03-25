// ───────────────────────────────────────────────────────
// Root Layout — Saran Neralla Portfolio
// ───────────────────────────────────────────────────────

import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Saran Neralla — Full Stack Developer',
  description: 'Full Stack Developer building elegant, scalable web experiences. Explore my projects, skills, and journey.',
  keywords: ['Full Stack Developer', 'React', 'Next.js', 'Node.js', 'Portfolio', 'Saran Neralla'],
  authors: [{ name: 'Saran Neralla' }],
  openGraph: {
    title: 'Saran Neralla — Full Stack Developer',
    description: 'Full Stack Developer building elegant, scalable web experiences.',
    url: 'https://saranneralla.com',
    siteName: 'Saran Neralla',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Saran Neralla — Full Stack Developer',
    description: 'Full Stack Developer building elegant, scalable web experiences.',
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
    <html lang="en" className="dark">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#0a0a0a" />
        <link rel="apple-touch-icon" href="/icon-192.png" />
      </head>
      <body className="bg-bg-primary text-text-primary antialiased">
        {children}
      </body>
    </html>
  );
}
