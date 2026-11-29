export const LOCALES = ['fr', 'en'] as const

export type Locale = (typeof LOCALES)[number]

export const DEFAULT_LOCALE: Locale = 'fr'

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value)
}

export function localeFromPath(path: string): Locale {
  const first = path.split('/')[1]
  return isLocale(first) ? first : DEFAULT_LOCALE
}
