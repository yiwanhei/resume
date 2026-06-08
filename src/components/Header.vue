<script setup>
import { useThemeStore } from '@/stores/theme'
import { useResumeStore } from '@/stores/resume'

/**
 * Header.vue - 头部导航栏组件
 * 功能：显示页面标题、主题切换按钮、数据加载状态
 * 知识点：Pinia 状态读取、emit 事件、v-bind 动态 class
 */
const themeStore = useThemeStore()
const resumeStore = useResumeStore()

// 向父组件派发编辑切换事件
const emit = defineEmits(['toggle-edit'])

// 主题切换
function handleToggleTheme() {
  themeStore.toggleTheme()
}

function handleToggleEdit() {
  emit('toggle-edit')
}
</script>

<template>
  <header class="resume-header">
    <div class="header-left">
      <h1 class="header-title">个人简历</h1>
      <span v-if="resumeStore.loading" class="header-loading">加载中...</span>
    </div>
    <div class="header-right">
      <!-- 主题切换按钮 -->
      <button
        class="header-btn"
        :title="themeStore.isDark ? '切换亮色模式' : '切换暗色模式'"
        @click="handleToggleTheme"
      >
        {{ themeStore.isDark ? '☀️' : '🌙' }}
      </button>
      <!-- 编辑按钮 -->
      <button class="header-btn header-btn-edit" @click="handleToggleEdit">
        ✎ 编辑
      </button>
    </div>
  </header>
</template>

<style scoped>
.resume-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 28px;
  background: #fff;
  border-bottom: 1px solid #e8ecf1;
  position: sticky;
  top: 0;
  z-index: 100;
  transition: background 0.3s;
}
.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}
.header-title {
  font-size: 18px;
  font-weight: 700;
  color: #1a2d4a;
  margin: 0;
}
.header-loading {
  font-size: 12px;
  color: #c9a84c;
  animation: pulse 1s infinite;
}
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}
.header-right {
  display: flex;
  gap: 8px;
}
.header-btn {
  padding: 6px 14px;
  border: 1px solid #e0e4e8;
  border-radius: 6px;
  background: #f8f9fb;
  color: #2c3e50;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.2s;
}
.header-btn:hover {
  background: #1a2d4a;
  color: #fff;
  border-color: #1a2d4a;
}
.header-btn-edit {
  background: #1a2d4a;
  color: #fff;
  border-color: #1a2d4a;
}
.header-btn-edit:hover {
  background: #c9a84c;
  border-color: #c9a84c;
}
</style>
