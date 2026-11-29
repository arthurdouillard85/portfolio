import '@fontsource/poppins/latin-300.css'
import '@fontsource/poppins/latin-400.css'
import '@fontsource/poppins/latin-500.css'
import '@fontsource/poppins/latin-600.css'
import './styles/main.css'

import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import { setupI18n } from './i18n'
import { routes } from './router/routes'

export const createApp = ViteSSG(
  App,
  {
    routes,
    scrollBehavior(to, _from, savedPosition) {
      if (savedPosition) return savedPosition
      if (to.hash) return { el: to.hash }
      return { top: 0 }
    },
  },
  ({ app }) => {
    const i18n = setupI18n()
    app.use(i18n)
  },
)
