import axios from 'axios'
import { env } from '@/config/env'
import { toApiError } from '@/lib/api-error'
import { authToken } from '@/lib/auth-token'

export const apiClient = axios.create({ baseURL: `${env.apiUrl}/api`, timeout: 20_000 })

apiClient.interceptors.request.use((config) => {
  const token = authToken.get()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

apiClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    const apiError = toApiError(error)
    if (apiError.status === 401) authToken.clear()
    return Promise.reject(apiError)
  },
)
