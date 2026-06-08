<script setup>
import { useResumeStore } from '@/stores/resume'
import { computed } from 'vue'

/**
 * SkillList.vue - 技能展示组件
 * 功能：以进度条形式展示专业技能等级
 * 知识点：v-for 列表渲染、computed 计算属性动态展示技能等级
 * 通过 computed 将数字等级映射为文字 + 百分比进度条
 */
const resumeStore = useResumeStore()

// 使用 store 中的计算属性：带进度和等级文字的技能列表
const skillsWithProgress = computed(() => resumeStore.skillsWithProgress)

// 等级对应的颜色映射
const levelColor = (level) => {
  const colors = {
    1: '#c9d6e3',
    2: '#89a9c4',
    3: '#4a7c9e',
    4: '#1a5a7a',
    5: '#0d3b56'
  }
  return colors[level] || '#c9d6e3'
}
</script>

<template>
  <div class="skill-section">
    <h2 class="sec-title">专业技能</h2>
    <div class="skill-list">
      <div
        v-for="skill in skillsWithProgress"
        :key="skill.name"
        class="skill-item"
      >
        <div class="skill-header">
          <span class="skill-name">{{ skill.name }}</span>
          <span class="skill-level">{{ skill.levelText }}</span>
        </div>
        <div class="skill-bar-bg">
          <div
            class="skill-bar-fill"
            :style="{ width: skill.progress + '%', background: levelColor(skill.level) }"
          ></div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.skill-section {
  margin-bottom: 0;
}
.sec-title {
  font-size: 13px;
  font-weight: 700;
  color: #1a2d4a;
  margin: 0 0 12px;
  padding-bottom: 5px;
  border-bottom: 2px solid #1a2d4a;
  letter-spacing: 0.5px;
  flex-shrink: 0;
  position: relative;
}
.sec-title::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 36px;
  height: 2px;
  background: #c9a84c;
}
.skill-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.skill-item {
  transition: all 0.2s;
  padding: 4px 0;
  cursor: default;
}
.skill-item:hover {
  transform: translateX(4px);
}
.skill-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 4px;
}
.skill-name {
  font-size: 11px;
  font-weight: 600;
  color: #2c3e50;
}
.skill-level {
  font-size: 10px;
  color: #8899aa;
  background: #f0f4fa;
  padding: 1px 8px;
  border-radius: 3px;
}
.skill-bar-bg {
  height: 6px;
  background: #eef0f4;
  border-radius: 3px;
  overflow: hidden;
}
.skill-bar-fill {
  height: 100%;
  border-radius: 3px;
  transition: width 0.6s ease;
}

/* 悬停效果 - 进度条高亮 */
.skill-item:hover .skill-bar-fill {
  box-shadow: 0 0 6px rgba(26, 45, 74, 0.3);
}
</style>
