import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Instrument_Serif, Manrope, IBM_Plex_Mono } from 'next/font/google'
import { SiteNav } from '@/components/layout/site-nav'
import { SiteFooter } from '@/components/layout/site-footer'
import { Loader } from '@/components/layout/loader'
import { CustomCursor } from '@/components/layout/custom-cursor'
import { SmoothScroll } from '@/components/motion/smooth-scroll'
import { site } from '@/lib/site'
import './globals.css'

const instrument = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-instrument' })
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope' })
const plexMono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-plex-mono' })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'Tessera Studio — Ideas shaped into experiences',
    template: '%s — Tessera Studio',
  },
  description: site.description,
  openGraph: {
    type: 'website',
    siteName: 'Tessera Studio',
    title: 'Tessera Studio — Ideas shaped into experiences',
    description: site.description,
    images: [{ url: '/images/sculpture.webp', width: 1800, height: 1012, alt: 'Champagne-gold abstract sculpture' }],
  },
  twitter: { card: 'summary_large_image' },
}

export const viewport: Viewport = {
  themeColor: '#11110f',
  colorScheme: 'dark',
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={`${instrument.variable} ${manrope.variable} ${plexMono.variable} bg-background`}>
      <body className="antialiased">
        <a
          href="#main"
          className="sr-only z-[110] bg-gold px-4 py-2 text-obsidian focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Loader />
        <SmoothScroll />
        <CustomCursor />
        <SiteNav />
        {children}
        <SiteFooter />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
