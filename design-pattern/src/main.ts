import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import '../src/style/global.css'

const app = createApp(App)

// Global error handler - prevents app from crashing
app.config.errorHandler = (err, instance, info) => {
  console.error('Global error:', err)
  console.error('Component:', instance)
  console.error('Error info:', info)

  // You could send this to an error tracking service like Sentry
  // Or show a toast notification to the user
}

app.use(createPinia())
app.use(router)

app.mount('#app')
