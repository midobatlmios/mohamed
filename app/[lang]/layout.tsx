import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { notFound } from 'next/navigation'
import { Geist, Hedvig_Letters_Serif } from 'next/font/google'
import { getDictionary } from '@/content/dictionary'
import { isLocale, localePath, locales } from '@/lib/i18n'
import { siteUrl } from '@/lib/site'
import '../globals.css'

const geist = Geist({ subsets: ['latin'], variable: '--font-geist', display: 'swap' })
// Studio theme (Hallmark): Hedvig Letters Serif for heads, Geist for everything else
const hedvig = Hedvig_Letters_Serif({ subsets: ['latin', 'latin-ext'], weight: '400', variable: '--font-hedvig', display: 'swap' })

type Props = { params: Promise<{ lang: string }> }

// Only /en (served at /) and /fr exist; anything else is a 404
export const dynamicParams = false
export const generateStaticParams = () => locales.map((lang) => ({ lang }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  if (!isLocale(lang)) return {}
  const t = getDictionary(lang).meta
  return {
    metadataBase: new URL(siteUrl),
    title: t.title,
    description: t.description,
    generator: 'Next.js',
    alternates: {
      canonical: localePath(lang),
      languages: { en: localePath('en'), fr: localePath('fr'), 'x-default': localePath('en') },
    },
    openGraph: {
      title: t.title,
      description: t.ogDescription,
      type: 'website',
      url: localePath(lang),
      siteName: 'Mohamed Bouamlat',
      locale: t.ogLocale,
      alternateLocale: locales.filter((l) => l !== lang).map((l) => getDictionary(l).meta.ogLocale),
    },
    keywords: ['Mohamed Bouamlat', 'Full-Stack Developer', 'Développeur Full-Stack', 'Next.js', 'React', 'Laravel', 'Casablanca'],
    // Tab icon: the eight-point star (public/icon.svg). The iOS home-screen icon comes from app/apple-icon.tsx.
    icons: {
      icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
      apple: [{ url: '/apple-icon', sizes: '180x180', type: 'image/png' }],
    },
  }
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f3f6f7' }, // --color-paper
    { media: '(prefers-color-scheme: dark)', color: '#0e1316' }, // --color-paper, dark
  ],
}

export default async function RootLayout({ children, params }: Props & { children: React.ReactNode }) {
  const { lang } = await params
  if (!isLocale(lang)) notFound()
  return (
    <html lang={lang} className={`${geist.variable} ${hedvig.variable}`}>
      <body className="antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
