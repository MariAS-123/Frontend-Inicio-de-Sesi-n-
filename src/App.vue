<template>
  <div id="app">
    <!-- Barra de navegación -->
    <nav class="navbar">
      <router-link to="/" class="brand">🏠 Mi App</router-link>

      <div class="nav-links">
        <router-link to="/">Inicio</router-link>

        <!-- Usuario NO autenticado -->
        <template v-if="!isAuthenticated">
          <router-link to="/login">Login</router-link>
          <router-link to="/register">Registro</router-link>
        </template>

        <!-- Usuario autenticado -->
        <template v-else>
          <router-link to="/profile">Perfil</router-link>
          <a href="#" @click.prevent="logout">Salir</a>
        </template>
      </div>
    </nav>

    <!-- Aquí se renderizan las vistas -->
    <main>
      <router-view />
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import authService from './services/authService'

const router = useRouter()

// Computed para saber si hay sesión
const isAuthenticated = computed(() => authService.isAuthenticated())

// Logout desde la barra
const logout = () => {
  authService.logout()
  router.push('/login')
}
</script>

<style>
/* Estilos globales */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

#app {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Navbar */
.navbar {
  background-color: #2196F3;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.brand {
  color: white;
  text-decoration: none;
  font-size: 1.5rem;
  font-weight: bold;
}

.brand:hover {
  opacity: 0.8;
}

.nav-links {
  display: flex;
  gap: 1.5rem;
  align-items: center;
}

.nav-links a {
  color: white;
  text-decoration: none;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  transition: background-color 0.3s;
}

.nav-links a:hover {
  background-color: rgba(255, 255, 255, 0.1);
}

.nav-links a.router-link-active {
  background-color: rgba(255, 255, 255, 0.2);
  font-weight: 500;
}

/* Main content */
main {
  min-height: calc(100vh - 60px);
}
</style>