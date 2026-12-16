import type { MetadataRoute } from 'next'
import { localePath } from '@/lib/i18n'
import { siteUrl } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = {
    en: `${siteUrl}${localePath('en')}`,
    fr: `${siteUrl}${localePath('fr')}`,
  }
  return [
    { url: languages.en, lastModified: new Date(), alternates: { languages } },
    { url: languages.fr, lastModified: new Date(), alternates: { languages } },
  ]
}
