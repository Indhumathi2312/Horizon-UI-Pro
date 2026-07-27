import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://horizon-ui.com'),
  title: 'Horizon UI PRO - Trendiest Premium React & Next.js Admin Dashboard Template',
  description:
    'Discover the trendiest premium React & Next.js Admin Template seamlessly integrated with Tailwind CSS & Figma. Sleek dark mode design and 400+ reusable components!',
  keywords: [
    'horizon ui',
    'horizon ui pro',
    'react admin template',
    'nextjs dashboard',
    'tailwind css admin template',
    'dark mode UI kit',
    'admin dashboard',
    'figma design tokens',
  ],
  icons: {
    icon: [
      { url: '/images/logos/horizon-logo.svg', type: 'image/svg+xml' },
    ],
    shortcut: ['/images/logos/horizon-logo.svg'],
    apple: [
      { url: '/images/logos/horizon-logo.svg', type: 'image/svg+xml' },
    ],
  },
  authors: [{ name: 'Horizon UI Team' }],
  openGraph: {
    title: 'Horizon UI PRO - Trendiest Premium React & Next.js Admin Dashboard Template',
    description:
      'Sleek dark mode design, 400+ components, 30+ ready-to-use pages built with Next.js App Router and Tailwind CSS.',
    url: 'https://horizon-ui.com/pro',
    siteName: 'Horizon UI Pro',
    images: [
      {
        url: '/images/dashboard/dashboard-preview.svg',
        width: 1200,
        height: 630,
        alt: 'Horizon UI Pro Presentation',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Horizon UI PRO - Trendiest Premium React & Next.js Admin Dashboard Template',
    description:
      'Discover Horizon UI PRO sleek dark mode design and 400+ components with Tailwind CSS & Next.js.',
    creator: '@horizon_ui',
    images: ['/images/dashboard/dashboard-preview.svg'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable}`}>
      <head>
        <link rel="icon" href="/images/logos/horizon-logo.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/images/logos/horizon-logo.svg" />
      </head>
      <body className="bg-navy-900 text-white min-h-screen flex flex-col font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
