import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { localeFromPath, type Locale } from '@/i18n/locales'
import { pagePath, type PageKey } from '@/router/pages'

export function useLocale() {
  const route = useRoute()
  const locale = computed<Locale>(() => route.meta.locale ?? localeFromPath(route.path))

  function path(page: PageKey, target: Locale = locale.value): string {
    return pagePath(page, target)
  }

  return { locale, path }
}
