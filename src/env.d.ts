/**
 * Este código configura la navegación principal de la aplicación Vue.
 * Define las rutas disponibles, controla el acceso a páginas protegidas
 * mediante autenticación y conecta el router con la aplicación.
 * Permite redirigir usuarios según su estado de sesión.
 */

/// <reference types="vite/client" />

declare module '*.vue' {
  import { DefineComponent } from 'vue'
  const component: DefineComponent<{}, {}, any>
  export default component
}
