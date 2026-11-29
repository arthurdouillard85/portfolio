import { createI18n } from 'vue-i18n'
import en, { type Messages } from './en'
import { LOCALE, type Locale } from './locales'

export function setupI18n() {
  return createI18n<[Messages], Locale, false>({
    legacy: false,
    locale: LOCALE,
    messages: { en },
  })
}

export type AppI18n = ReturnType<typeof setupI18n>
