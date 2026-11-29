import { onMounted, ref } from 'vue'

type Theme = 'light' | 'dark'

/** The initial theme is set by an inline script in index.html to avoid a flash. */
export function useTheme() {
  const isDark = ref(false)

  onMounted(() => {
    isDark.value = document.documentElement.dataset.theme === 'dark'
  })

  function apply(theme: Theme) {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('theme', theme)
    } catch {
      // Storage unavailable: the choice lasts for this page only.
    }
  }

  function toggle() {
    isDark.value = !isDark.value
    apply(isDark.value ? 'dark' : 'light')
  }

  return { isDark, toggle }
}
