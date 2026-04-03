import './assets/main.css'
import { createApp } from 'vue'
import App from './App.vue'
import router from './router/myRouter.js'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
// 1. 创建应用实例
const app = createApp(App)
// 注册所有Element Plus图标
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)
}
// 2. 注册全局资源（Element Plus、路由等）
app.use(router)
app.use(ElementPlus)
// 3. 挂载应用到页面
app.mount('#app')

