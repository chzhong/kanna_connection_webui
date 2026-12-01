import { createApp } from 'vue'
import { ElLoading, ElMessage, ElMessageBox, ElNotification, provideGlobalConfig } from 'element-plus'
import 'element-plus/es/components/loading/style/css'
import 'element-plus/es/components/message/style/css'
import 'element-plus/es/components/message-box/style/css'
import 'element-plus/es/components/notification/style/css'
import cn from 'element-plus/es/locale/lang/zh-cn'
import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(router)
provideGlobalConfig({ locale: cn }, app, true)
// The Vite resolver handles template components; install only shared services and v-loading.
app.use(ElLoading).use(ElMessage).use(ElMessageBox).use(ElNotification)
app.mount('#app')
