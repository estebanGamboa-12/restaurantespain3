import type { Metadata } from 'next'
import { Inter_Tight, Instrument_Serif, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import SmoothScroll from '@/components/SmoothScroll'
import Cursor from '@/components/Cursor'
import Loader from '@/components/Loader'
import Header from '@/components/Header'
import { getTenant } from '@/lib/tenant'

const interTight = Inter_Tight({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800'],
  variable: '--font-inter-tight',
  display: 'swap',
})

const instrument = Instrument_Serif({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-instrument',
  display: 'swap',
})

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://esteban-dev.com'),
  title: {
    default: 'Casa Brasa - Restaurante en Madrid',
    template: '%s / Casa Brasa',
  },
  description:
    'Demo multi-cliente para restaurantes en Espana con reservas, carta, ambiente y datos adaptados por subdominio.',
  keywords: [
    'restaurante madrid',
    'restaurante espana',
    'reservas restaurante',
    'web para restaurantes',
    'taberna madrid',
    'cocina espanola',
  ],
  authors: [{ name: 'Esteban Dev' }],
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    siteName: 'Casa Brasa',
    title: 'Casa Brasa - Restaurante en Madrid',
    description:
      'Una demo elegante para restaurantes en Espana, lista para subdominios por cliente.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80',
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Casa Brasa - Restaurante en Madrid',
    description: 'Demo multi-cliente para restaurantes en Espana.',
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  alternates: { canonical: '/' },
}

const restaurantLd = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: 'Casa Brasa',
  description: 'Cocina espanola de brasa con reservas online.',
  url: 'https://casa-brasa.esteban-dev.com',
  telephone: '+34 91 234 5678',
  email: 'reservas@casabrasa.es',
  priceRange: '€€',
  servesCuisine: 'Spanish',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Calle del Barquillo 18',
    addressLocality: 'Madrid',
    postalCode: '28004',
    addressCountry: 'ES',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '13:30',
      closes: '00:00',
    },
  ],
  acceptsReservations: 'True',
  image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const tenant = getTenant()

  return (
    <html lang="es-ES" className={`${interTight.variable} ${instrument.variable} ${jetbrains.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantLd) }}
        />
      </head>
      <body className="bg-bone text-ink antialiased">
        <Loader />
        <Cursor />
        <Header brandName={tenant.name} />
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  )
}
