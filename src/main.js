import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './routes'
import './routes/guards'
import { createPinia } from 'pinia'

const pinia = createPinia()

createApp(App).use(router).use(pinia).mount('#app')

// const app = createApp(App)
// app.use(플러그인1)
// app.use(플러그인2)
// app.mount('#app')
