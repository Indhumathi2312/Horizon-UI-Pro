import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  weight: ['300', '400', '500', '600', '700', '800'],
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL('https://usa.advaitlabs.com'),
  title: 'Advait Labs | World-Class Digital Marketing, Web & Software Studio',
  description:
    'Advait Labs is a senior growth and technology studio for ambitious U.S. companies. Digital marketing, AI SEO, PPC, web development, and custom software tied directly to revenue.',
  keywords: [
    'advait labs',
    'digital marketing agency',
    'ai seo cite framework',
    'google ads ppc',
    'web development',
    'shopify ecommerce',
    'cro web design',
  ],
  icons: {
    icon: [
      { url: '/site-favi-icon.png', type: 'image/png' },
    ],
    shortcut: ['/site-favi-icon.png'],
    apple: [
      { url: '/site-favi-icon.png', type: 'image/png' },
    ],
  },
  authors: [{ name: 'Advait Labs Team' }],
  openGraph: {
    title: 'Advait Labs | World-Class Digital Marketing, Web & Software Studio',
    description:
      'Engineered to scale. Senior operators, U.S.-calibre work, and consistent execution that keeps moving while you sleep.',
    url: 'https://usa.advaitlabs.com',
    siteName: 'Advait Labs',
    images: [
      {
        url: '/images/hero/hero-marketing.png',
        width: 1200,
        height: 630,
        alt: 'Advait Labs Presentation',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Advait Labs | World-Class Digital Marketing, Web & Software Studio',
    description:
      'Senior growth and technology studio for ambitious U.S. companies. Working while you sleep (IST ⇄ ET).',
    creator: '@advaitlabs',
    images: ['/images/hero/hero-marketing.png'],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`scroll-smooth ${inter.variable}`}>
      <head>
        <link rel="icon" href="/site-favi-icon.png" type="image/png" />
        <link rel="apple-touch-icon" href="/site-favi-icon.png" />
      </head>
      <body className="bg-navy-900 text-white min-h-screen flex flex-col font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
