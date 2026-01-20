/*Este servicio se encarga de:
- Login
- Registro
- Obtener el perfil
- Manejar el token 

Esta es la LOGICA DE AUTENTICACION
*/

import api from "./api";

const authService = {
    //Registro de un nuevo usuario 

    async register(userData: any){
        try{

            //Envia los datos al backend
            const response = await api.post('/auth/register', userData)

            //Retorna solo la data (no toda la respuesta)
            return response.data
        }catch (error: any){
            //Si el backend devuelve error, se relanza para manejarlo en la vista
            throw error.response?.data || {message: 'Error de Conexión'}
        }
    },

    //Iniciar sesión
    async login(credentials: any){
        try{
            //Llama al endpoint de login
            const response = await api.post('/auth/login', credentials)

            //Si el backend devuelve un token 
            if(response.data.access_token){
                //Se guarda el token en el navegador
                localStorage.setItem('access_token', response.data.access_token)
            }

            //Retorna la respuesta 
            return response.data
        }catch (error: any){
            throw error.response?.data || {message: 'Error de Conexión'}
        }
    },

    //Obtiene el perfil del usuario autenticado 
    //El token se agrega automáticamente por el interceptor
    async getProfile(){
        try{
            const response = await api.get('/auth/profile')
            return response.data
        }catch (error: any){
            throw error.response?.data || {message: 'Error al obtener el perfil '}
        }
    },  

    //Cierra sesión
    //Simplemente elimina el token 
    logout(){
        localStorage.removeItem('access_token')
    },

    //Verifica si el usuario está autenticado
    isAuthenticated(): boolean{
        return !!localStorage.getItem('access_token')
    },   

    //Obtiene el token 
    getToken(): string | null{
        return localStorage.getItem('access_token')
    }
}

export default authService