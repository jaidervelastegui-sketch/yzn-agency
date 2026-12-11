import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import PageTransition from "@/components/ui/PageTransition";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL('https://yzn-agency.vercel.app'),
  title: {
    default: 'YZN | Agencia Creativa y Productora Audiovisual',
    template: '%s | YZN',
  },
  description: 'Producción audiovisual, branding, marketing digital y estrategia de contenido para marcas y creadores. Convertimos ideas en presencia.',
  keywords: [
    'agencia creativa',
    'productora audiovisual',
    'branding',
    'marketing digital',
    'producción de videos',
    'edición de videos',
    'fotografía comercial',
    'contenido para redes sociales',
    'creadores',
    'Tulcán',
    'Ecuador',
  ],
  authors: [{ name: 'YZN Agency' }],
  creator: 'YZN Agency',
  publisher: 'YZN Agency',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://yzn-agency.vercel.app'),
  alternates: {
    canonical: '/',
    languages: {
      'es': '/',
      'x-default': '/',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'es_EC',
    url: 'https://yzn-agency.vercel.app',
    siteName: 'YZN Agency',
    title: 'YZN | Agencia Creativa y Productora Audiovisual',
    description: 'Producción audiovisual, branding, marketing digital y estrategia de contenido para marcas y creadores. Convertimos ideas en presencia.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'YZN Agency - Agencia Creativa y Productora Audiovisual',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'YZN | Agencia Creativa y Productora Audiovisual',
    description: 'Producción audiovisual, branding, marketing digital y estrategia de contenido para marcas y creadores. Convertimos ideas en presencia.',
    images: ['/og-image.png'],
    creator: '@yzn_agency',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    // Add verification codes when available
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://wa.me" />
      </head>
      <body className="min-h-full flex flex-col"><PageTransition>{children}</PageTransition></body>
    </html>
  );
}