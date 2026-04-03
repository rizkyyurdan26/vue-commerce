import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router/route'
import { createPinia } from 'pinia'
import { useAuthStore } from './stores/auth'

const app = createApp(App)

const pinia = createPinia()
app.use(pinia)

const auth = useAuthStore()
auth.loadUser()
app.use(router)
app.mount('#app')
