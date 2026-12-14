import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';

const roboto = localFont({
  src: [
    {
      path: './fonts/roboto-latin-300-normal.woff2',
      weight: '300',
      style: 'normal',
    },
    {
      path: './fonts/roboto-latin-300-italic.woff2',
      weight: '300',
      style: 'italic',
    },
    {
      path: './fonts/roboto-latin-400-normal.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: './fonts/roboto-latin-400-italic.woff2',
      weight: '400',
      style: 'italic',
    },
    {
      path: './fonts/roboto-latin-500-normal.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: './fonts/roboto-latin-500-italic.woff2',
      weight: '500',
      style: 'italic',
    },
    {
      path: './fonts/roboto-latin-700-normal.woff2',
      weight: '700',
      style: 'normal',
    },
    {
      path: './fonts/roboto-latin-700-italic.woff2',
      weight: '700',
      style: 'italic',
    },
  ],
  variable: '--font-roboto',
  display: 'swap',
  fallback: ['Segoe UI', 'Helvetica Neue', 'Arial', 'sans-serif'],
});

const playfair = localFont({
  src: [
    {
      path: './fonts/playfair-display-latin-400-normal.woff2',
      weight: '400',
      style: 'normal',
    },
    {
      path: './fonts/playfair-display-latin-400-italic.woff2',
      weight: '400',
      style: 'italic',
    },
    {
      path: './fonts/playfair-display-latin-500-normal.woff2',
      weight: '500',
      style: 'normal',
    },
    {
      path: './fonts/playfair-display-latin-500-italic.woff2',
      weight: '500',
      style: 'italic',
    },
    {
      path: './fonts/playfair-display-latin-600-normal.woff2',
      weight: '600',
      style: 'normal',
    },
    {
      path: './fonts/playfair-display-latin-600-italic.woff2',
      weight: '600',
      style: 'italic',
    },
    {
      path: './fonts/playfair-display-latin-700-normal.woff2',
      weight: '700',
      style: 'normal',
    },
    {
      path: './fonts/playfair-display-latin-700-italic.woff2',
      weight: '700',
      style: 'italic',
    },
  ],
  variable: '--font-playfair',
  display: 'swap',
  fallback: ['Georgia', 'Times New Roman', 'serif'],
});

export const metadata: Metadata = {
  title: 'Dipanjali Gold & Trading',
  description:
    'Dipanjali Gold Trading - institutional-grade physical bullion, vaulting, and refining.',
  icons: {
    icon: [
      { url: '/favicon.png', type: 'image/png', sizes: '64x64' },
      { url: '/favicon-48.png', type: 'image/png', sizes: '48x48' },
      { url: '/icon.png', type: 'image/png', sizes: '32x32' },
    ],
    shortcut: '/favicon.png',
    apple: [{ url: '/apple-icon.png', type: 'image/png', sizes: '180x180' }],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#0a0908',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${roboto.variable} ${playfair.variable}`}>{children}</body>
    </html>
  );
}
