import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath, URL } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import vue from '@vitejs/plugin-vue'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import { buildSitemap } from './src/seo/sitemap'

/**
 * Injects the Umami tracker only when both variables are defined.
 * Umami is cookie-free, so no consent banner is required.
 */
function umami(scriptUrl?: string, websiteId?: string): Plugin {
  return {
    name: 'umami',
    transformIndexHtml() {
      if (!scriptUrl || !websiteId) return []
      return [
        {
          tag: 'script',
          attrs: { defer: true, src: scriptUrl, 'data-website-id': websiteId },
          injectTo: 'head',
        },
      ]
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')

  return {
    plugins: [vue(), tailwindcss(), umami(env.VITE_UMAMI_URL, env.VITE_UMAMI_WEBSITE_ID)],
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
    ssgOptions: {
      script: 'async',
      formatting: 'minify',
      dirStyle: 'flat',
      // "/" is a redirect to "/fr" (see vercel.json): no page to pre-render.
      includedRoutes: (paths: string[]) =>
        paths.filter((path: string) => path !== '/' && !path.includes(':')),
      onFinished() {
        writeFileSync(resolve(process.cwd(), 'dist/sitemap.xml'), buildSitemap())
      },
    },
  }
})
