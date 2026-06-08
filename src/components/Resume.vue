<script setup>
import { ref, reactive, watch, onMounted } from 'vue'
import { useResumeStore } from '@/stores/resume'
import Header from './Header.vue'
import PersonalInfo from './PersonalInfo.vue'
import SkillList from './SkillList.vue'
import Experience from './Experience.vue'

/**
 * Resume.vue - 简历主容器组件
 * 功能：整合所有子组件，管理编辑面板和响应式交互
 * 知识点：watch 监听数据变化、ref/reactive 响应式数据、emit 父子通信
 */

const resumeStore = useResumeStore()

// ====== 编辑状态 ======
const editing = ref(false)

// 切换编辑模式
function toggleEdit() {
  editing.value = !editing.value
}

// ====== 数据修改提示 ======
const showSaveTip = ref(false)
let saveTipTimer = null

// 使用 watch 监听 store 中的技能数据变化，弹出修改提示
watch(
  () => resumeStore.skills,
  () => {
    showSaveTip.value = true
    clearTimeout(saveTipTimer)
    saveTipTimer = setTimeout(() => {
      showSaveTip.value = false
    }, 3000)
  },
  { deep: true }
)

// ====== 编辑面板输入字段 ======
const newSkill = ref('')
const newCourse = ref('')
const newHonorName = ref('')
const newHonorDesc = ref('')

function addSkill() {
  if (newSkill.value.trim()) {
    resumeStore.skills.push({ name: newSkill.value.trim(), level: 3 })
    newSkill.value = ''
  }
}
function removeSkill(i) { resumeStore.skills.splice(i, 1) }

function addCourse() {
  if (newCourse.value.trim()) {
    resumeStore.courses.push(newCourse.value.trim())
    newCourse.value = ''
  }
}
function removeCourse(i) { resumeStore.courses.splice(i, 1) }

function addDetail(expIndex) {
  resumeStore.experiences[expIndex].details.push('')
}
function removeDetail(expIndex, detailIndex) {
  resumeStore.experiences[expIndex].details.splice(detailIndex, 1)
}

function addHonor() {
  if (newHonorName.value.trim()) {
    resumeStore.honors.push({ name: newHonorName.value.trim(), desc: newHonorDesc.value.trim() })
    newHonorName.value = ''
    newHonorDesc.value = ''
  }
}
function removeHonor(i) { resumeStore.honors.splice(i, 1) }

// ====== 初始加载数据 ======
onMounted(() => {
  if (!resumeStore.loaded) {
    resumeStore.loadData()
  }
})
</script>

<template>
  <div class="resume-page">
    <!-- 头部导航组件 -->
    <Header @toggle-edit="toggleEdit" />

    <!-- 数据修改提示 -->
    <transition name="fade">
      <div v-if="showSaveTip" class="save-tip">📝 数据已修改</div>
    </transition>

    <!-- 简历主体 -->
    <div class="resume-body">
      <div class="sheet" :class="{ shifted: editing }">
        <!-- 个人信息侧边栏组件 -->
        <PersonalInfo :editing="editing" />

        <!-- 主内容区 -->
        <main class="body">
          <!-- 教育/工作经历组件 -->
          <Experience />

          <!-- 技能展示组件 -->
          <SkillList />

          <!-- 荣誉奖项 -->
          <section class="sec sec-honor">
            <h2 class="sec-title">荣誉奖项</h2>
            <div v-for="h in resumeStore.honors" :key="h.name" class="honor-row">
              <span class="honor-name">{{ h.name }}</span>
              <span class="honor-desc">{{ h.desc }}</span>
            </div>
          </section>

          <!-- 自我评价 -->
          <section class="sec sec-eval">
            <h2 class="sec-title">自我评价</h2>
            <p class="eval-text">{{ resumeStore.selfEval }}</p>
          </section>
        </main>
      </div>
    </div>

    <!-- ====== 编辑面板 ====== -->
    <div class="edit-panel" :class="{ open: editing }">
      <h2 class="ep-title">
        编辑简历内容
        <button class="ep-close" @click="toggleEdit">×</button>
      </h2>
      <div class="ep-scroll">
        <!-- 个人信息 -->
        <fieldset class="ep-group">
          <legend>个人信息</legend>
          <label>姓名 <input v-model="resumeStore.info.name" /></label>
          <label>电话 <input v-model="resumeStore.info.phone" /></label>
          <label>邮箱 <input v-model="resumeStore.info.email" /></label>
          <label>性别 <input v-model="resumeStore.info.gender" /></label>
          <label>年龄 <input v-model="resumeStore.info.age" /></label>
          <label>学历 <input v-model="resumeStore.info.education" /></label>
          <label>届别 <input v-model="resumeStore.info.graduationYear" /></label>
          <label>学校 <input v-model="resumeStore.info.school" /></label>
          <label>专业 <input v-model="resumeStore.info.major" /></label>
          <label>在校时间 <input v-model="resumeStore.info.schoolPeriod" /></label>
          <label>求职意向 <input v-model="resumeStore.info.jobTarget" /></label>
          <label>座右铭 <input v-model="resumeStore.info.motto" /></label>
          <label>照片路径 <input v-model="resumeStore.info.photoUrl" placeholder="/photo.jpg" /></label>
        </fieldset>

        <!-- 课程 -->
        <fieldset class="ep-group">
          <legend>主修课程</legend>
          <div class="ep-tags">
            <span v-for="(c, i) in resumeStore.courses" :key="i" class="ep-tag">
              {{ c }} <i @click="removeCourse(i)">×</i>
            </span>
          </div>
          <div class="ep-add">
            <input v-model="newCourse" @keyup.enter="addCourse" placeholder="输入课程名" />
            <button @click="addCourse">+</button>
          </div>
        </fieldset>

        <!-- 技能 -->
        <fieldset class="ep-group">
          <legend>技术技能</legend>
          <div class="ep-tags">
            <span v-for="(s, i) in resumeStore.skills" :key="i" class="ep-tag">
              {{ s.name }} <i @click="removeSkill(i)">×</i>
            </span>
          </div>
          <div class="ep-add">
            <input v-model="newSkill" @keyup.enter="addSkill" placeholder="输入技能名" />
            <button @click="addSkill">+</button>
          </div>
        </fieldset>

        <!-- 项目经历编辑 -->
        <fieldset class="ep-group">
          <legend>项目经历</legend>
          <div v-for="(exp, i) in resumeStore.projectExperiences" :key="i">
            <label>项目名 <input v-model="exp.title" /></label>
            <label>技术栈 <input v-model="exp.tech" /></label>
            <label>角色 <input v-model="exp.role" /></label>
            <div class="ep-label">详情描述</div>
            <div v-for="(d, j) in exp.details" :key="j" class="ep-detail-row">
              <input v-model="exp.details[j]" placeholder="描述内容" />
              <button class="ep-sm" @click="removeDetail(i, j)">×</button>
            </div>
            <button class="ep-btn" @click="addDetail(i)">+ 添加描述</button>
          </div>
        </fieldset>

        <!-- 荣誉 -->
        <fieldset class="ep-group">
          <legend>荣誉奖项</legend>
          <div v-for="(h, i) in resumeStore.honors" :key="i" class="ep-honor-row">
            <input v-model="h.name" placeholder="奖项名" />
            <input v-model="h.desc" placeholder="说明" />
            <button class="ep-sm" @click="removeHonor(i)">×</button>
          </div>
          <div class="ep-add">
            <input v-model="newHonorName" placeholder="奖项名" />
            <input v-model="newHonorDesc" placeholder="说明" />
            <button @click="addHonor">+</button>
          </div>
        </fieldset>

        <!-- 自评 -->
        <fieldset class="ep-group">
          <legend>自我评价</legend>
          <textarea v-model="resumeStore.selfEval" rows="3"></textarea>
        </fieldset>

        <!-- 语言 & 兴趣 -->
        <fieldset class="ep-group">
          <legend>语言 & 兴趣</legend>
          <label>语言1 <input v-model="resumeStore.languages[0]" /></label>
          <label>语言2 <input v-model="resumeStore.languages[1]" /></label>
          <label>兴趣1 <input v-model="resumeStore.interests[0]" /></label>
          <label>兴趣2 <input v-model="resumeStore.interests[1]" /></label>
          <label>兴趣3 <input v-model="resumeStore.interests[2]" /></label>
          <label>兴趣4 <input v-model="resumeStore.interests[3]" /></label>
        </fieldset>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* ====== 数据修改提示 ====== */
.save-tip {
  position: fixed;
  top: 60px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1001;
  background: #1a2d4a;
  color: #fff;
  padding: 8px 20px;
  border-radius: 6px;
  font-size: 13px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* ====== 页面布局 ====== */
.resume-page {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: #eef0f4;
}
.resume-body {
  display: flex;
  justify-content: center;
  padding: 28px;
  flex: 1;
}

/* ====== 简历纸张 ====== */
.sheet {
  display: flex;
  width: 794px;
  max-width: 100%;
  background: #fff;
  box-shadow: 0 6px 28px rgba(0, 0, 0, 0.13);
  font-family: 'Microsoft YaHei', 'PingFang SC', 'Noto Sans SC', sans-serif;
  font-size: 13px;
  color: #2c3e50;
  line-height: 1.65;
  transition: transform 0.3s;
}
.sheet.shifted {
  transform: translateX(-200px);
}

/* ====== 主内容 ====== */
.body {
  flex: 1;
  padding: 28px 26px 28px 22px;
  display: flex;
  flex-direction: column;
}
.sec {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.sec:first-child {
  flex: 1.1;
}
.sec-honor {
  flex: 0.7;
}
.sec-eval {
  flex: 0.85;
}
.sec-title {
  font-size: 13px;
  font-weight: 700;
  color: #1a2d4a;
  margin: 0 0 7px;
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
.honor-row {
  display: flex;
  justify-content: space-between;
  padding: 4px 0;
  border-bottom: 1px dashed #eef2f7;
  font-size: 11px;
}
.honor-row:last-child {
  border-bottom: none;
}
.honor-name {
  font-weight: 600;
  color: #1a2d4a;
}
.honor-desc {
  color: #999;
  font-size: 10px;
}
.eval-text {
  font-size: 11px;
  color: #555;
  line-height: 1.85;
  margin: 0;
}

/* ====== 编辑面板 ====== */
.edit-panel {
  position: fixed;
  top: 0;
  right: -420px;
  width: 400px;
  height: 100vh;
  background: #fff;
  box-shadow: -4px 0 20px rgba(0, 0, 0, 0.15);
  z-index: 999;
  transition: right 0.3s;
  display: flex;
  flex-direction: column;
  font-size: 13px;
}
.edit-panel.open {
  right: 0;
}
.ep-title {
  font-size: 15px;
  padding: 16px 18px;
  background: #1a2d4a;
  color: #fff;
  margin: 0;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.ep-close {
  background: none;
  border: none;
  color: rgba(255,255,255,0.6);
  font-size: 22px;
  cursor: pointer;
  padding: 0 4px;
  line-height: 1;
  transition: color 0.2s;
}
.ep-close:hover {
  color: #fff;
}
.ep-scroll {
  flex: 1;
  overflow-y: auto;
  padding: 12px 18px 40px;
}
.ep-group {
  border: 1px solid #e0e4e8;
  border-radius: 6px;
  padding: 12px;
  margin-bottom: 12px;
}
.ep-group legend {
  font-weight: 600;
  font-size: 12px;
  color: #1a2d4a;
  padding: 0 6px;
}
.ep-group label {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: #555;
  margin: 4px 0;
}
.ep-group label input {
  flex: 1;
  padding: 4px 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 12px;
}
.ep-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  margin-bottom: 6px;
}
.ep-tag {
  background: #f0f4fa;
  padding: 2px 8px;
  border-radius: 3px;
  font-size: 11px;
  color: #1a2d4a;
}
.ep-tag i {
  cursor: pointer;
  color: #999;
  margin-left: 3px;
  font-style: normal;
}
.ep-tag i:hover {
  color: #e74c3c;
}
.ep-add {
  display: flex;
  gap: 4px;
}
.ep-add input {
  flex: 1;
  padding: 4px 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 12px;
}
.ep-add button,
.ep-btn {
  background: #1a2d4a;
  color: #fff;
  border: none;
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 12px;
  cursor: pointer;
  white-space: nowrap;
}
.ep-add button:hover,
.ep-btn:hover {
  background: #c9a84c;
}
.ep-label {
  font-size: 11px;
  color: #888;
  margin: 4px 0 2px;
}
.ep-detail-row,
.ep-honor-row {
  display: flex;
  gap: 4px;
  margin: 3px 0;
}
.ep-detail-row input,
.ep-honor-row input {
  flex: 1;
  padding: 3px 6px;
  border: 1px solid #ddd;
  border-radius: 3px;
  font-size: 11px;
}
.ep-sm {
  background: none;
  border: none;
  color: #999;
  cursor: pointer;
  font-size: 14px;
  padding: 0 4px;
}
.ep-sm:hover {
  color: #e74c3c;
}
.ep-group textarea {
  width: 100%;
  padding: 6px 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 12px;
  resize: vertical;
  font-family: inherit;
}

/* ====== 打印样式 ====== */
@media print {
  .edit-panel {
    display: none !important;
  }
  .resume-page {
    background: none;
  }
  .resume-body {
    padding: 0;
  }
  .sheet {
    width: 210mm;
    height: 297mm;
    max-height: none;
    box-shadow: none;
    transform: none !important;
    font-size: 12px;
  }
  @page {
    size: A4;
    margin: 0;
  }
}

/* ====== 小屏适配 ====== */
@media screen and (max-width: 840px) {
  .resume-body {
    padding: 0;
    align-items: flex-start;
  }
  .sheet {
    max-height: none;
    flex-direction: column;
  }
  .body {
    padding: 20px 16px;
  }
  .sec {
    flex: none;
  }
  .edit-panel {
    width: 100%;
    right: -100%;
  }
}
</style>
