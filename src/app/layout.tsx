import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'SecondShelf — Give Books a Second Life | Fair Used Book Pricing',
  description:
    'Official digital hub for SecondShelf. Calculate fair second-hand book prices based on condition and retail value. Connect with us directly on Instagram to buy, sell, and trade pre-owned books.',
  keywords: [
    'SecondShelf',
    'used books',
    'second hand books',
    'fair book price calculator',
    'book valuation',
    'buy used books',
    'sell used books',
    'trade books',
  ],
  authors: [{ name: 'SecondShelf' }],
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FAF8F3] text-[#111612] flex flex-col antialiased selection:bg-[#122416] selection:text-[#FAF8F3]">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
