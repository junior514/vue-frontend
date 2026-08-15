import axios from 'axios'
import { useToastStore } from '../stores/toastStore'

const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/api',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
})

// Interceptor global de errores: red, 4xx y 5xx
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const toast = useToastStore()

    if (!error.response) {
      toast.error('Error de conexión. Verifica que el servidor esté activo.')
    } else {
      const { status, data } = error.response

      if (status === 422) {
        toast.error(data.message || 'Datos inválidos')
      } else if (status === 404) {
        toast.error(data.message || 'Recurso no encontrado')
      } else if (status >= 500) {
        toast.error('Error interno del servidor. Intenta nuevamente.')
      } else {
        toast.error(data.message || 'Ocurrió un error inesperado')
      }
    }

    return Promise.reject(error)
  }
)

export default api