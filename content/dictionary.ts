import type { Locale } from "@/lib/i18n"
import { en } from "@/content/en"
import { fr } from "@/content/fr"

/**
 * Every piece of visible copy on the site, per language. Names, URLs, tech stacks and images
 * stay in components/portfolio.tsx; anything a reader sees in a sentence lives here.
 * Placeholders like {name} are filled with fill() from lib/i18n.ts.
 */
export type Dict = {
  meta: { title: string; description: string; ogDescription: string; ogLocale: string }
  skip: string
  backToTop: string
  nav: { label: string; work: string; experience: string; projects: string; photography: string; contact: string }
  /** The link to the other language, written in that language */
  switchTo: { short: string; label: string }
  location: string
  hero: {
    role: string; emailMe: string; seeWork: string; portraitAlt: string
    badgeLabel: string; badgeRing: string
    profileLabel: string; profile: string
    stackLabel: string; shipsWith: string; trainingIn: string
    contactLabel: string
  }
  work: { title: string; intro: string }
  shipped: {
    groups: Record<"nextjs" | "shopify" | "wordpress", { detail: string; text: string }>
    /** {name} */ homepageOf: string
    /** {name} */ openLive: string
  }
  cases: {
    label: string
    /** {name} */ alt: string
    /** {name} */ altInner: string
    items: Record<"gigalab" | "afg", { kind: string; text: string; facts: { value: string; label: string }[] }>
  }
  experience: {
    title: string
    companyDates: string
    role: string; roleDates: string; lead: string; seeWork: string
    /** English-only translation of the French quote; null hides it */
    recoTranslation: string | null
    recoRole: string; recoDoc: string; recoDocMeta: string
    internRole: string; internDates: string
    internship: Record<"oumnitrade" | "sunlux", { text: string; alt?: string; /** link to the personal-project follow-up */ more?: string }>
    codeOnGitHub: string
  }
  projects: {
    title: string; kind: string; liveDemo: string
    items: Record<"sirh" | "library" | "tasks", { name: string; text: string; alt: string; points?: { label: string; text: string }[] }>
  }
  background: { title: string }
  skills: {
    title: string
    labels: Record<"production" | "learning" | "tools" | "methods" | "languages", string>
    languages: string[]
  }
  education: {
    title: string
    items: Record<"master" | "licence" | "ofppt", { title: string; place: string; text: string; diplomaAlt?: string; /** issuer and date shown next to the diploma link */ diplomaMeta?: string }>
    viewDiploma: string
    certifications: {
      title: string; view: string; meta: string
      items: Record<"devdb" | "frontmobile" | "sysadmin", { title: string; alt: string }>
    }
  }
  interests: {
    title: string; kickboxing: string; reading: string; film: string; photography: string
    shelfTitle: string; shelfText: string; shelf1Alt: string; shelf2Alt: string
    filmsTitle: string; filmsText: string; filmsProfile: string
    /** Titles as released in the reader's language */
    films: { nostalgia: string; apocalypse: string; theEnd: string; distant: string }
  }
  photography: {
    title: string
    /** {n} */ introMany: string
    introOne: string
    /** {n} {total} {alt} */ open: string
    scroll: string; view: string; viewer: string; close: string; prev: string; next: string
    /** Used when a photo file name gives no description */
    fallbackAlt: string
  }
  contact: { title: string; text: string }
}

export type GalleryLabels = Pick<Dict["photography"], "open" | "scroll" | "view" | "viewer" | "close" | "prev" | "next">

const dictionaries: Record<Locale, Dict> = { en, fr }
export const getDictionary = (locale: Locale): Dict => dictionaries[locale]
