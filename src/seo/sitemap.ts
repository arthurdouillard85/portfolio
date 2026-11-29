import { SITE_URL } from '../config'
import { DEFAULT_LOCALE, LOCALES } from '../i18n/locales'
import { PAGE_KEYS, pagePath } from '../router/pages'

/** Builds sitemap.xml with hreflang alternates for every localised page. */
export function buildSitemap(): string {
  const urls = PAGE_KEYS.flatMap((page) =>
    LOCALES.map((locale) => {
      const alternates = LOCALES.map(
        (alt) =>
          `    <xhtml:link rel="alternate" hreflang="${alt}" href="${SITE_URL}${pagePath(page, alt)}"/>`,
      )
      alternates.push(
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}${pagePath(page, DEFAULT_LOCALE)}"/>`,
      )
      return [
        '  <url>',
        `    <loc>${SITE_URL}${pagePath(page, locale)}</loc>`,
        ...alternates,
        '  </url>',
      ].join('\n')
    }),
  )

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n')
}
