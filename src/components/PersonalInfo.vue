<script setup>
import { storeToRefs } from 'pinia'
import { useResumeStore } from '@/stores/resume'

/**
 * PersonalInfo.vue - 个人信息侧边栏组件
 * 功能：展示姓名、照片、联系方式、基本信息、技能标签、兴趣方向
 * 知识点：props 响应式数据、v-for 列表渲染、插值表达式
 * 接收父组件传入的 editing 状态控制编辑模式
 */
const resumeStore = useResumeStore()
// 使用 storeToRefs 保持响应性
const { info, languages, interests, skills } = storeToRefs(resumeStore)

// 接收父组件传入的编辑状态
defineProps({
  editing: {
    type: Boolean,
    default: false
  }
})
</script>

<template>
  <aside class="panel">
    <!-- 装饰条 -->
    <div class="panel-accent"></div>

    <!-- 照片 -->
    <div class="photo-box">
      <img :src="info.photoUrl" alt="证件照" class="photo" />
    </div>

    <!-- 姓名 -->
    <h1 class="p-name">{{ info.name }}</h1>
    <p class="p-motto">{{ info.motto }}</p>

    <div class="p-divider"></div>

    <!-- 联系方式 -->
    <div class="p-group">
      <h3 class="p-label">联系方式</h3>
      <p class="p-text">{{ info.phone }}</p>
      <p class="p-text">{{ info.email }}</p>
    </div>
    <div class="p-divider"></div>

    <!-- 求职意向 -->
    <div class="p-group">
      <h3 class="p-label">求职意向</h3>
      <p class="p-text">{{ info.jobTarget }}</p>
    </div>
    <div class="p-divider"></div>

    <!-- 基本信息 -->
    <div class="p-group">
      <h3 class="p-label">基本信息</h3>
      <p class="p-text">{{ info.gender }} · {{ info.age }}岁 · {{ info.education }}</p>
      <p class="p-text">{{ info.graduationYear }}</p>
    </div>
    <div class="p-divider"></div>

    <!-- 语言能力 -->
    <div class="p-group">
      <h3 class="p-label">语言能力</h3>
      <p class="p-text" v-for="l in languages" :key="l">{{ l }}</p>
    </div>
    <div class="p-divider"></div>

    <!-- 技术标签 -->
    <div class="p-group p-skills">
      <h3 class="p-label">技术栈</h3>
      <div class="pills">
        <span v-for="s in skills" :key="s.name || s" class="pill">{{ s.name || s }}</span>
      </div>
    </div>
    <div class="p-divider"></div>

    <!-- 兴趣方向 -->
    <div class="p-group">
      <h3 class="p-label">兴趣方向</h3>
      <div class="p-tags">
        <span v-for="i in interests" :key="i">{{ i }}</span>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.panel {
  width: 30%;
  background: #1a2d4a;
  color: rgba(255, 255, 255, 0.92);
  padding: 0 16px 22px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
}
.panel-accent {
  height: 5px;
  background: #c9a84c;
  margin: 0 -16px;
  margin-bottom: 24px;
}
.photo-box {
  width: 82px;
  aspect-ratio: 35 / 45;
  margin: 0 auto;
  border: 2px solid rgba(255, 255, 255, 0.2);
  border-radius: 2px;
  overflow: hidden;
  flex-shrink: 0;
  background: rgba(255, 255, 255, 0.06);
}
.photo {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.p-name {
  text-align: center;
  font-size: 19px;
  font-weight: 700;
  letter-spacing: 3px;
  margin: 12px 0 2px;
  color: #fff;
}
.p-motto {
  text-align: center;
  font-size: 9px;
  color: rgba(255, 255, 255, 0.4);
  font-style: italic;
  margin: 0 0 4px;
}
.p-divider {
  height: 1px;
  background: rgba(255, 255, 255, 0.08);
  margin: 7px 0;
}
.p-group {
  flex-shrink: 0;
}
.p-skills {
  flex: 1;
}
.p-label {
  font-size: 9px;
  color: rgba(255, 255, 255, 0.35);
  letter-spacing: 1.5px;
  margin: 0 0 4px;
  font-weight: 500;
}
.p-text {
  font-size: 11px;
  line-height: 1.8;
  margin: 0;
  color: rgba(255, 255, 255, 0.88);
}
.pills {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}
.pill {
  background: rgba(255, 255, 255, 0.07);
  padding: 2px 8px;
  border-radius: 3px;
  font-size: 9.5px;
  color: rgba(255, 255, 255, 0.82);
}
.p-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
}
.p-tags span {
  font-size: 10px;
  color: rgba(255, 255, 255, 0.58);
}
.p-tags span::before {
  content: '· ';
  color: rgba(255, 255, 255, 0.2);
}

/* 小屏适配 */
@media screen and (max-width: 840px) {
  .panel {
    width: 100%;
    padding: 20px 16px;
  }
  .panel-accent {
    margin: 0 -16px 16px;
  }
}
</style>
