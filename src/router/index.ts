/**
 * El propósito de este archivo es configurar las rutas de la aplicación y protegerlas
 * 
 */

//Importa funciones base de Vue Router
import {createRouter, createWebHistory} from 'vue-router'

//Importa el servicion de autenticacion 
import authService from '../services/authService'

//Importa las vistas (páginas)
import HomeView from '../views/HomeView.vue'
import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'
import ProfileView from '../views/ProfileView.vue'


//Se define las rutas de aplicación
const routes =[
  {
  path: '/',
  name: 'home',
  component: HomeView
  },
  {
    path: '/login',
    name: 'login',
    component: LoginView,
    meta:{
      requiresGuest: true //solo usuarios no autenticados
    }
  },
  {
    path: '/register',
    name: 'register',
    component: RegisterView,
    meta:{
      requiresGuest: true //solo usuarios no autenticados
    }
  },
  {
    path: '/profile',
    name: 'profile',
    component: ProfileView,
    meta: {
      requiresAuth: true
    }
  },
  //Ruta comodín (cualquier URL no definida)
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  } 
]

//Se crea la instancia del router 
const router = createRouter({
  history: createWebHistory(),
  routes
})

/**
 * GUARD DE NAVEGACIÓN GLOBAL
 * Se ejecuta ANTES de cada cambio de ruta
 */
router.beforeEach((to, from, next) => {
  //Se verifica si el usuario tiene token 
  const isAuthenticated = authService.isAuthenticated()

  //Ruta protegida y usuario NO autenticado
  if (to.meta.requiresAuth && !isAuthenticated) {
    next({name: 'login'})
    return
  }

  // Ruta solo para invitados y usuario autenticado
  if (to.meta.requiresGuest && isAuthenticated) {
    next({name: 'profile'})
    return
  }

  //En cualquier otro caso, permitir la navegación
  next()
})  

//Se exporta el router
export default router






