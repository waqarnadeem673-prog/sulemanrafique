import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Suleman Rafiq — Senior Frontend Web Developer',
  description:
    'Suleman Rafiq is a Senior Frontend Web Developer with 6+ years of experience building high-performance websites, web applications, WordPress, and Shopify experiences.',
  openGraph: {
    title: 'Suleman Rafiq — Senior Frontend Web Developer',
    description:
      'Frontend development, WordPress, Shopify, performance, and SEO.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Suleman Rafiq — Senior Frontend Web Developer',
    description:
      'Frontend development, WordPress, Shopify, performance, and SEO.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
