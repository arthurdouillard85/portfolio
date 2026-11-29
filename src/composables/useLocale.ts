import { computed } from 'vue'
import { LOCALE, type Locale } from '@/i18n/locales'
import { pagePath, type PageKey } from '@/router/pages'

export function useLocale() {
  const locale = computed<Locale>(() => LOCALE)
  return { locale, path: (page: PageKey) => pagePath(page) }
}
