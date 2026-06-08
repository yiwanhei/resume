import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { fetchResumeData, saveResumeData } from '@/api/resume'

/**
 * 简历数据 Pinia Store
 * 管理所有简历数据的全局状态，支持从后端 API 动态获取和保存
 */
export const useResumeStore = defineStore('resume', () => {
  // ====== 个人信息（直接内联默认数据，确保页面有数据展示） ======
  const info = ref({
    name: '范泽华',
    phone: '138xxxx1234',
    email: 'zehua_fan@qq.com',
    gender: '男',
    age: '20',
    education: '大专',
    graduationYear: '2027届（应届）',
    school: '河北资源环境职业技术学院',
    major: '计算机应用技术',
    schoolPeriod: '2024.09 - 2027.06',
    jobTarget: 'Java开发 / AI应用开发',
    motto: '用代码创造价值，以技术探索未来',
    photoUrl: '/photo.jpg'
  })

  // ====== 课程 ======
  const courses = ref([
    'Java面向对象编程', '数据结构与算法', 'MySQL数据库',
    'Web前端开发（Vue）', 'SpringBoot框架', '计算机网络',
    '操作系统', '软件工程'
  ])

  // ====== 技能列表（带等级） ======
  const skills = ref([
    { name: 'Java', level: 5 },
    { name: 'SpringBoot', level: 4 },
    { name: 'MyBatis', level: 4 },
    { name: 'MySQL', level: 4 },
    { name: 'Vue.js', level: 3 },
    { name: 'Element Plus', level: 3 },
    { name: 'JWT', level: 3 },
    { name: 'C语言', level: 3 },
    { name: 'Flyway', level: 2 },
    { name: 'Python', level: 2 },
    { name: 'AI Agent', level: 2 },
    { name: '大数据', level: 1 }
  ])

  // ====== 经历列表 ======
  const experiences = ref([
    {
      type: 'project',
      title: '论文选题管理系统',
      tech: 'Vue + SpringBoot + MyBatis + MySQL + Flyway',
      role: '全栈独立开发',
      details: [
        '基于RBAC权限模型，实现管理员、教师、学生三种角色的分级权限管理',
        'SpringBoot + MyBatis 构建 RESTful 后端接口，使用 Flyway 管理数据库版本迁移',
        'Vue 3 + Element Plus 开发响应式管理界面，覆盖选题发布、在线申报、导师审核、结果公示全流程',
        'JWT 无状态认证 + 前端路由守卫，构建安全的登录与访问控制体系',
        '独立完成系统分析、数据库设计、接口开发到前端联调的全栈交付'
      ]
    },
    {
      type: 'education',
      title: '河北资源环境职业技术学院',
      period: '2024.09 - 2027.06',
      major: '计算机应用技术',
      education: '大专',
      details: [
        '主修课程：Java、数据结构、MySQL、SpringBoot、Vue.js 等',
        '综合排名专业前5%，连续获得奖学金',
        '独立完成前后端分离全栈项目'
      ]
    }
  ])

  // ====== 荣誉 ======
  const honors = ref([
    { name: '国家励志奖学金', desc: '综合排名专业前5%' },
    { name: '校级一等奖学金', desc: '连续两学期获得' },
    { name: '校级助学金', desc: '表现突出获表彰' }
  ])

  // ====== 自评 ======
  const selfEval = ref('热爱编程，具备扎实的全栈开发基础。独立完成前后端分离项目，熟练掌握 Java、SpringBoot、Vue 等主流技术栈。对 AI 应用与大数据方向充满热情，课余持续学习 AI Agent 技术。善于独立思考与自主攻克技术难点，期待在代码创造领域持续成长。')

  // ====== 语言 & 兴趣 ======
  const languages = ref(['普通话（母语）', '英语（基础读写）'])
  const interests = ref(['开源项目', 'AI 技术探索', '算法挑战', '科技博客写作'])

  // ====== 加载状态 ======
  const loading = ref(false)
  const loaded = ref(false)

  // ====== 计算属性：技能等级动态展示 ======
  // 将数字等级转为文字描述
  const skillLevelDescriptions = computed(() => ({
    1: '了解',
    2: '基础',
    3: '掌握',
    4: '熟练',
    5: '精通'
  }))

  // 返回带等级文字和百分比进度的技能列表
  const skillsWithProgress = computed(() => {
    return skills.value.map(skill => ({
      ...skill,
      levelText: skillLevelDescriptions.value[skill.level] || '未知',
      progress: (skill.level / 5) * 100
    }))
  })

  // ====== 计算属性：按类型筛选经历 ======
  const projectExperiences = computed(() =>
    experiences.value.filter(exp => exp.type === 'project')
  )
  const educationExperiences = computed(() =>
    experiences.value.filter(exp => exp.type === 'education')
  )

  // ====== 动作：从后端加载数据 ======
  async function loadData() {
    loading.value = true
    try {
      const data = await fetchResumeData()
      info.value = data.info
      courses.value = data.courses
      skills.value = data.skills
      experiences.value = data.experiences
      honors.value = data.honors
      selfEval.value = data.selfEval
      languages.value = data.languages
      interests.value = data.interests
      loaded.value = true
    } catch (e) {
      console.error('加载简历数据失败:', e)
    } finally {
      loading.value = false
    }
  }

  // ====== 动作：保存数据到后端 ======
  async function saveData() {
    const data = {
      info: info.value,
      courses: courses.value,
      skills: skills.value,
      experiences: experiences.value,
      honors: honors.value,
      selfEval: selfEval.value,
      languages: languages.value,
      interests: interests.value
    }
    try {
      await saveResumeData(data)
      return true
    } catch (e) {
      console.error('保存数据失败:', e)
      return false
    }
  }

  return {
    info, courses, skills, experiences, honors,
    selfEval, languages, interests, loading, loaded,
    skillsWithProgress, skillLevelDescriptions,
    projectExperiences, educationExperiences,
    loadData, saveData
  }
})
