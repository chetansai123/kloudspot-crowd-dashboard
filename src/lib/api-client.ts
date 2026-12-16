import axios, { isAxiosError } from 'axios'
import { env } from '@/config/env'
import { toApiError } from '@/lib/api-error'
import { authToken } from '@/lib/auth-token'

const SESSION_ENDED_STATUSES = [401, 403]

export const apiClient = axios.create({ baseURL: `${env.apiUrl}/api`, timeout: 20_000 })

apiClient.interceptors.request.use((config) => {
  const token = authToken.get()
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

const sentCurrentToken = (error: unknown) =>
  isAxiosError(error) && error.config?.headers.Authorization === `Bearer ${authToken.get()}`

apiClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    const apiError = toApiError(error)
    if (SESSION_ENDED_STATUSES.includes(apiError.status ?? 0) && sentCurrentToken(error)) {
      authToken.clear()
    }
    return Promise.reject(apiError)
  },
)
