import axios from 'axios'

/**
 * 简历数据 API 服务层
 * 通过 Axios 从 JSON 模拟接口获取简历数据（支持后端 API）
 */

const API_BASE = ''

/**
 * 获取简历数据
 * 优先直接从 JSON 模拟文件读取，确保页面有数据展示
 * 若后端就绪，可以先访问后端接口
 * @returns {Promise<Object>} 简历数据对象
 */
export async function fetchResumeData() {
  // 直接从 public/mock/resume.json 读取模拟数据
  // 这是最可靠的加载方式，确保页面始终有数据
  const response = await axios.get('/mock/resume.json?t=' + Date.now())
  return response.data
}

/**
 * 保存简历数据到后端
 * @param {Object} data 简历数据
 * @returns {Promise<Object>} 保存结果
 */
export async function saveResumeData(data) {
  try {
    const response = await axios.post(`${API_BASE}/api/resume`, data, {
      headers: { 'Content-Type': 'application/json' }
    })
    return response.data
  } catch (err) {
    console.warn('后端未就绪，数据仅保存在前端:', err.message)
    return { success: false, message: '后端未就绪' }
  }
}
