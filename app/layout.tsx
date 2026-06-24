import type { Metadata, Viewport } from 'next';
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Vitalis — Saúde Global em Tempo Real',
  description:
    'Monitore virus no mundo em tempo real com um globo 3D interativo e cuide do seu bem-estar diario com ferramentas inteligentes.',
  applicationName: 'Vitalis',
  authors: [{ name: 'Vitalis Team' }],
  keywords: [
    'saude', 'globo 3d', 'virus', 'bem-estar', 'pwa',
    'saude global', 'pandemia', 'monitoramento', 'meditacao',
    'hidratacao', 'sono', 'humor',
  ],
  manifest: '/manifest.json',
  icons: {
    icon: '/icons/icon-192.png',
    apple: '/icons/icon-192.png',
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Vitalis',
  },
  formatDetection: { telephone: false },
  openGraph: {
    title: 'Vitalis — Saúde Global em Tempo Real',
    description:
      'Globo 3D com dados de virus em tempo real + ferramentas diarias de bem-estar.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vitalis — Saúde Global em Tempo Real',
    description: 'Globo 3D com virus em tempo real + ferramentas de bem-estar diario.',
  },
};

export const viewport: Viewport = {
  themeColor: '#04060a',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: 'cover',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrains.variable}`}>
      <head>
        <link rel="manifest" href="/manifest.json" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="apple-touch-icon" href="/icons/icon-192.png" />
        <meta name="theme-color" content="#04060a" />
        <meta name="mobile-web-app-capable" content="yes" />
      </head>
      <body>
        {children}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('serviceWorker' in navigator) {
                window.addEventListener('load', () => {
                  navigator.serviceWorker.register('/sw.js').catch(() => {});
                });
              }
            `,
          }}
        />
      </body>
    </html>
  );
}
