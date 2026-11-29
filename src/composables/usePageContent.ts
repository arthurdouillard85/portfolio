import { computed } from 'vue'
import { PAGE_CONTENT } from '@/content/pages'
import { useLocale } from './useLocale'

export function usePageContent() {
  const { locale } = useLocale()
  return computed(() => PAGE_CONTENT[locale.value])
}
