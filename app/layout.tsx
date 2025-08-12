import type React from 'react';
import type { Metadata } from 'next';
import { Inter, Poppins } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const poppins = Poppins({
  subsets: ['latin'],
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
});

export const metadata: Metadata = {
  title: 'Muhammad Fiqry Azaria - Portfolio',
  description:
    'Personal portfolio of Muhammad Fiqry Azaria, a fresh graduate in Sharia Financial Management with experience in project management, finance, and data analysis.',
  keywords: [
    'Finance',
    'Project Management',
    'React',
    'Next.js',
    'TypeScript',
    'Financial Analysis',
  ],
  authors: [{ name: 'Muhammad Fiqry Azaria' }],
  creator: 'Muhammad Fiqry Azaria',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://your-domain.com', // Ganti dengan domain Anda
    title: 'Muhammad Fiqry Azaria - Portfolio',
    description:
      'Personal portfolio of Muhammad Fiqry Azaria, a fresh graduate in Sharia Financial Management.',
    siteName: 'Muhammad Fiqry Azaria Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Muhammad Fiqry Azaria - Portfolio',
    description:
      'Personal portfolio of Muhammad Fiqry Azaria, a fresh graduate in Sharia Financial Management.',
  },
  robots: {
    index: true,
    follow: true,
  },
  generator: 'v0.dev',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} antialiased`}
    >
      {/* Hapus 'cursor-none' dari sini */}
      <body className="font-sans">{children}</body>
    </html>
  );
}
