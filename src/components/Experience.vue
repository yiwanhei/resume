<script setup>
import { storeToRefs } from 'pinia'
import { ref } from 'vue'
import { useResumeStore } from '@/stores/resume'

/**
 * Experience.vue - 教育/工作经历展示组件
 * 功能：展示教育背景和项目经历，支持点击展开/收起详情
 * 知识点：v-for 列表渲染、v-if 条件渲染（展开/收起）、ref 响应式追踪展开状态
 * 父子组件传值：接收父组件传入的经历数据
 */
const resumeStore = useResumeStore()
// 使用 storeToRefs 保持响应性
const { projectExperiences, educationExperiences, courses } = storeToRefs(resumeStore)

// 使用 ref 追踪每个经历的展开/收起状态
const expandedMap = ref({})

/**
 * 切换指定经历的展开/收起状态
 * @param {number} index - 经历索引
 * @param {string} type - 经历类型，用于区分同名索引
 */
function toggleExpand(index, type) {
  const key = `${type}-${index}`
  expandedMap.value[key] = !expandedMap.value[key]
}

function isExpanded(index, type) {
  return !!expandedMap.value[`${type}-${index}`]
}
</script>

<template>
  <div class="experience-section">
    <!-- 教育背景 -->
    <div class="exp-block">
      <h2 class="sec-title">教育背景</h2>
      <div v-if="educationExperiences.length > 0">
        <div
          v-for="(exp, i) in educationExperiences"
          :key="'edu-' + i"
          class="exp-card"
        >
          <div class="exp-card-header" @click="toggleExpand(i, 'edu')">
            <div class="exp-card-left">
              <strong class="exp-title">{{ exp.title }}</strong>
              <span class="exp-meta" v-if="exp.major">{{ exp.major }} · {{ exp.education }}</span>
            </div>
            <div class="exp-card-right">
              <span class="exp-period">{{ exp.period }}</span>
              <span class="exp-toggle">{{ isExpanded(i, 'edu') ? '收起 ▲' : '展开 ▼' }}</span>
            </div>
          </div>
          <!-- v-if 控制详情展开/收起 -->
          <div v-if="isExpanded(i, 'edu')" class="exp-details">
            <ul>
              <li v-for="(d, j) in exp.details" :key="j">{{ d }}</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- 课程标签（教育经历为空时展示默认课程） -->
      <div class="courses-block" v-if="educationExperiences.length === 0">
        <h4 class="sec-label">主修课程</h4>
        <div class="tag-row">
          <span v-for="c in courses" :key="c">{{ c }}</span>
        </div>
      </div>
    </div>

    <!-- 项目经历 -->
    <div class="exp-block">
      <h2 class="sec-title">项目经历</h2>
      <div v-if="projectExperiences.length > 0">
        <div
          v-for="(exp, i) in projectExperiences"
          :key="'proj-' + i"
          class="exp-card"
        >
          <div class="exp-card-header" @click="toggleExpand(i, 'proj')">
            <div class="exp-card-left">
              <strong class="exp-title">{{ exp.title }}</strong>
              <span class="exp-meta">{{ exp.role }}</span>
            </div>
            <div class="exp-card-right">
              <span class="exp-tech">{{ exp.tech }}</span>
              <span class="exp-toggle">{{ isExpanded(i, 'proj') ? '收起 ▲' : '展开 ▼' }}</span>
            </div>
          </div>
          <!-- v-if 控制详情展开/收起 -->
          <div v-if="isExpanded(i, 'proj')" class="exp-details">
            <ul>
              <li v-for="(d, j) in exp.details" :key="j">{{ d }}</li>
            </ul>
          </div>
        </div>
      </div>
      <!-- 无项目经历时的占位提示 -->
      <div v-if="projectExperiences.length === 0" class="exp-empty">
        <p>暂无项目经历</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.experience-section {
  display: flex;
  flex-direction: column;
  gap: 18px;
  flex: 1;
}
.exp-block {
  display: flex;
  flex-direction: column;
}
.sec-title {
  font-size: 13px;
  font-weight: 700;
  color: #1a2d4a;
  margin: 0 0 8px;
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
.sec-label {
  font-size: 11px;
  color: #555;
  font-weight: 500;
  margin: 0 0 6px;
}
.tag-row {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}
.tag-row span {
  background: #f0f4fa;
  padding: 2px 10px;
  border-radius: 3px;
  font-size: 10px;
  color: #1a2d4a;
}

/* 经历卡片 */
.exp-card {
  border: 1px solid #eef0f4;
  border-radius: 6px;
  margin-bottom: 8px;
  transition: all 0.2s;
}
.exp-card:hover {
  border-color: #c9a84c;
  box-shadow: 0 2px 8px rgba(201, 168, 76, 0.15);
}
.exp-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 14px;
  cursor: pointer;
  user-select: none;
}
.exp-card-header:hover {
  background: #f8f9fb;
}
.exp-card-left {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.exp-card-right {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}
.exp-title {
  font-size: 12px;
  color: #1a2d4a;
}
.exp-meta {
  font-size: 10px;
  color: #8899aa;
}
.exp-period {
  font-size: 10.5px;
  color: #8899aa;
}
.exp-tech {
  font-size: 10px;
  color: #1a2d4a;
  background: #f0f4fa;
  padding: 1px 8px;
  border-radius: 3px;
  max-width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.exp-toggle {
  font-size: 10px;
  color: #c9a84c;
  font-weight: 600;
  white-space: nowrap;
}
.exp-details {
  padding: 0 14px 10px;
  border-top: 1px solid #eef0f4;
}
.exp-details ul {
  margin: 6px 0 0;
  padding-left: 14px;
  font-size: 11px;
  color: #4a4a4a;
  line-height: 1.75;
}
.exp-details li {
  margin-bottom: 3px;
}
.exp-empty {
  padding: 20px;
  text-align: center;
  color: #ccc;
  font-size: 12px;
}
.courses-block {
  margin-top: 4px;
}
</style>
