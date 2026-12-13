import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './styles/main.scss'

const app = createApp(App).use(router)
router.isReady().then(() => app.mount('#app'))
