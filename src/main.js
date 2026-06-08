import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'

const app = createApp(App)

// 注册 Pinia 状态管理
app.use(createPinia())

app.mount('#app')
