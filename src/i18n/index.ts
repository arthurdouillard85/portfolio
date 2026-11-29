import { createI18n } from 'vue-i18n'
import en from './en'
import fr, { type Messages } from './fr'
import { DEFAULT_LOCALE, type Locale } from './locales'

export function setupI18n(locale: Locale = DEFAULT_LOCALE) {
  return createI18n<[Messages], Locale, false>({
    legacy: false,
    locale,
    fallbackLocale: DEFAULT_LOCALE,
    messages: { fr, en },
  })
}

export type AppI18n = ReturnType<typeof setupI18n>
