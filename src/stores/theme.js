import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

/**
 * 主题 Pinia Store
 * 管理页面主题色切换，支持亮色/暗色模式
 */
export const useThemeStore = defineStore('theme', () => {
  // ====== 主题状态 ======
  const isDark = ref(false)

  // ====== 主题切换 ======
  function toggleTheme() {
    isDark.value = !isDark.value
  }

  // ====== 监听主题变化，自动更新页面样式 ======
  watch(isDark, (newVal) => {
    if (newVal) {
      document.documentElement.classList.add('dark-theme')
    } else {
      document.documentElement.classList.remove('dark-theme')
    }
  })

  return { isDark, toggleTheme }
})
