import { SITE_URL } from '../config'
import { PAGE_KEYS, pagePath } from '../router/pages'

/** Builds sitemap.xml with every page. */
export function buildSitemap(): string {
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...PAGE_KEYS.map((page) => `  <url><loc>${SITE_URL}${pagePath(page)}</loc></url>`),
    '</urlset>',
    '',
  ].join('\n')
}
