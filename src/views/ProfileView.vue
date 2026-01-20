<template>
  <div class="profile-container">
    <div class="profile-card">
      <h1>Mi Perfil</h1>

      <!-- Estado de carga -->
      <div v-if="isLoading" class="loading">
        Cargando información del perfil...
      </div>

      <!-- Mensaje de error -->
      <div v-else-if="errorMessage" class="error-message">
        {{ errorMessage }}
      </div>

      <!-- Información del usuario -->
      <div v-else-if="user" class="profile-content">
        <div class="avatar">
          {{ getInitial(user.nombre) }}
        </div>

        <div class="user-info">
          <div class="info-item">
            <span class="label">Nombre:</span>
            <span class="value">{{ user.nombre }}</span>
          </div>

          <div class="info-item">
            <span class="label">Email:</span>
            <span class="value">{{ user.email }}</span>
          </div>

          <div class="info-item">
            <span class="label">ID:</span>
            <span class="value">{{ user.userId || user.sub || user.id }}</span>
          </div>
        </div>

        <button @click="handleLogout" class="btn-logout">
          Cerrar Sesión
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import authService from '../services/authService'

const router = useRouter()

const user = ref<any>(null)
const isLoading = ref(true)
const errorMessage = ref('')

const getInitial = (nombre: string) => {
  return nombre ? nombre.charAt(0).toUpperCase() : '?'
}

const loadProfile = async () => {
  try {
    const response = await authService.getProfile()
    // El backend devuelve: { message: '...', user: {...} }
    user.value = response.user || response
    console.log('Perfil cargado:', user.value)
  } catch (error: any) {
    console.error('Error al cargar perfil:', error)
    errorMessage.value = 'No se pudo cargar el perfil. Inicia sesión nuevamente.'
    setTimeout(() => {
      authService.logout()
      router.push('/login')
    }, 2000)
  } finally {
    isLoading.value = false
  }
}

const handleLogout = () => {
  authService.logout()
  router.push('/login')
}

onMounted(() => {
  loadProfile()
})
</script>

<style scoped>
.profile-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f5f5f5;
  padding: 20px;
}

.profile-card {
  background: white;
  padding: 40px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  max-width: 500px;
  width: 100%;
  text-align: center;
}

h1 {
  margin-bottom: 30px;
  color: #333;
}

.loading {
  padding: 20px;
  color: #666;
  font-size: 16px;
}

.error-message {
  background-color: #ffebee;
  color: #c62828;
  padding: 15px;
  border-radius: 4px;
  margin-bottom: 20px;
}

.profile-content {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.avatar {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48px;
  font-weight: bold;
  margin-bottom: 30px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.user-info {
  width: 100%;
  margin-bottom: 30px;
}

.info-item {
  display: flex;
  justify-content: space-between;
  padding: 15px;
  border-bottom: 1px solid #eee;
  text-align: left;
}

.info-item:last-child {
  border-bottom: none;
}

.label {
  font-weight: 600;
  color: #666;
}

.value {
  color: #333;
  font-weight: 500;
}

.btn-logout {
  width: 100%;
  padding: 14px;
  background-color: #ff5722;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.3s;
}

.btn-logout:hover {
  background-color: #e64a19;
}
</style>