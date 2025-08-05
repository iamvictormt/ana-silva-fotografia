import type React from 'react';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Navigation } from '@/components/navigation';
import { Footer } from '@/components/footer';
import { ScrollToTop } from '@/components/scroll-to-top';
import { BackToTop } from '@/components/back-to-top';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Ana Silva Fotografia | Fotógrafa Profissional',
  description:
    'Fotógrafa especializada em eventos, ensaios e natureza. Capturando momentos únicos com qualidade e criatividade.',
  keywords: 'fotografia, eventos, ensaios, natureza, fotógrafa profissional, São Paulo',
  authors: [{ name: 'Ana Silva' }],
  openGraph: {
    title: 'Ana Silva Fotografia | Fotógrafa Profissional',
    description:
      'Fotógrafa especializada em eventos, ensaios e natureza. Capturando momentos únicos com qualidade e criatividade.',
    type: 'website',
    locale: 'pt_BR',
  },
  generator: 'v0.dev',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        {/* Ícone padrão */}
        <link rel="icon" href="/favicon.ico" />
        {/* Ícones para diferentes tamanhos de tela */}
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        {/* Ícones para dispositivos Android */}
        <link rel="icon" type="image/png" sizes="192x192" href="/android-chrome-192x192.png" />
        <link rel="icon" type="image/png" sizes="512x512" href="/android-chrome-512x512.png" />
      </head>
      <body className={`${inter.className} antialiased`}>
        <ScrollToTop />
        <Navigation />
        <main className="min-h-screen page-transition">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
