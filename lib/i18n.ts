export const locales = ["en", "fr"] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = "en"

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value)
}

/** English lives at `/` (rewritten to `/en` in next.config.mjs), French at `/fr`. */
export function localePath(locale: Locale): string {
  return locale === defaultLocale ? "/" : `/${locale}`
}

/** Fills `{name}`-style placeholders: fill("Open {n}", { n: 3 }) → "Open 3" */
export function fill(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, k: string) => String(vars[k] ?? `{${k}}`))
}
