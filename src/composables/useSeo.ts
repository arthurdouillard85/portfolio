import { useHead } from '@unhead/vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { SITE_URL } from '@/config'
import { pagePath, type PageKey } from '@/router/pages'
import { useLocale } from './useLocale'

const OG_IMAGE = `${SITE_URL}/og-image.png`

/** Title, description, canonical and Open Graph for a page. */
export function useSeo(page: PageKey | 'notFound', extra: { jsonLd?: object } = {}) {
  const { t } = useI18n()
  const { locale } = useLocale()

  const title = computed(() => {
    const own = t(`meta.${page}.title`)
    return page === 'home' ? own : `${own} · ${t('meta.siteName')}`
  })
  const description = computed(() => t(`meta.${page}.description`))
  const url = computed(() => (page === 'notFound' ? undefined : `${SITE_URL}${pagePath(page)}`))

  useHead({
    htmlAttrs: { lang: locale },
    title,
    meta: [
      { name: 'description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: () => t('meta.siteName') },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { property: 'og:image', content: OG_IMAGE },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:locale', content: 'en_GB' },
      { name: 'twitter:card', content: 'summary_large_image' },
      ...(page === 'notFound' ? [{ name: 'robots', content: 'noindex' }] : []),
    ],
    link: page === 'notFound' ? [] : [{ rel: 'canonical', href: url }],
    script: extra.jsonLd
      ? [{ type: 'application/ld+json', innerHTML: JSON.stringify(extra.jsonLd) }]
      : [],
  })
}
