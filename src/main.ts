/**
 * Archivo: src/main.ts
 * Punto de entrada de la aplicación
 */

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// Crear la aplicación Vue
const app = createApp(App)

// Registrar el router como plugin
app.use(router)

// Montar la app en el DOM
app.mount('#app')
