import type { Metadata, Viewport } from 'next'
import { Analytics } from '@vercel/analytics/next'
import '@fontsource-variable/archivo/wdth.css'
import './globals.css'
import { site } from '@/lib/site'

const title = 'Camera’s, alarm en wifi in Rotterdam en Den Haag | Addendum'
const description = 'Abdullah van Addendum installeert beveiligingscamera’s, alarmsystemen en wifi bij woningen en bedrijven in Zuid-Holland. Gratis advies op locatie. App 06 24 78 28 34.'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: '%s | Addendum' },
  description,
  alternates: { canonical: '/' },
  openGraph: { title, description, locale: 'nl_NL', type: 'website', siteName: site.name, url: '/', images: [{ url: '/og.jpg', width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image' },
  icons: { icon: '/icon.svg', apple: '/apple-icon.png' },
}

export const viewport: Viewport = { themeColor: '#ffffff', width: 'device-width', initialScale: 1 }

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: site.name,
  description,
  telephone: site.phoneIntl,
  url: site.url,
  image: `${site.url}/og.jpg`,
  address: { '@type': 'PostalAddress', addressRegion: 'Zuid-Holland', addressCountry: 'NL' },
  areaServed: ['Rotterdam', 'Den Haag', 'Zuid-Holland'],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="nl">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
