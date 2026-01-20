/*Lo que se hace en este archivo es configurar Axios como cliente 
para que se comunique con el backend. ES LA INFRAESTRUCTURA 

- Este archivo centraliza las configuraciones de HTTP:
    - URL base del backend
    - Headers
    - Interceptores 
*/

import axios from 'axios';

//Se crea una instancia de axios, que permite tener una configuracion global
const api = axios.create({
    //Todas las peticiones van a usar este URL como base
    baseURL: 'http://localhost:3000',

    //Headers que se enviaran en todas las peticiones
    headers: {
        'Content-Type': 'application/json'
    }
})

/**
 * Interceptores de Peticiones (Request)
 * Código que se ejecuta automáticamente antes de que 
 * cualquier petición salga del frontend hacia el backend
 */

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('access_token')
        if(token){
            // CORREGIDO: Usar backticks (`) en lugar de comillas simples (')
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    (error) => {
        return Promise.reject(error)    
    }
)

/**
 * Interceptores de Respuestas (Response)
 * Este código se ejecuta después de recibir la 
 * respuesta del backend
 */
api.interceptors.response.use(
    (response) => {
        //Si la respuesta fue exitosa solo se retorna
        return response
    },
    (error) => {
        //Si el backend responde con error y el status es 401
        if(error.response && error.response.status === 401){
            //El token ya no es válido y se elimina
            localStorage.removeItem('access_token')
            //Se redirige al usuario al login
            window.location.href = '/login'
        }
        //Se rechaza la promesa para que el error se maneje en el lugar donde se llamó
        return Promise.reject(error)
    }
)

//Se exporta la instancia configurada para usarla en toda la aplicación
export default api