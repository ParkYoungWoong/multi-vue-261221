import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './routes'
import './routes/guards'

createApp(App).use(router).mount('#app')

// const app = createApp(App)
// app.use(플러그인1)
// app.use(플러그인2)
// app.mount('#app')
