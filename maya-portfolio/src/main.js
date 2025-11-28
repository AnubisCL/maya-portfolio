import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/main.css'

// 导入音效管理工具
import { soundEffects, vSound } from './utils/soundEffects.js'

const app = createApp(App)

// 注册音效指令
app.directive('sound', vSound)

// 全局提供音效管理器
app.config.globalProperties.$soundEffects = soundEffects

app.use(router)
app.mount('#app')
