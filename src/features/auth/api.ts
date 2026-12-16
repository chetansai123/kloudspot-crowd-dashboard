import { apiClient } from '@/lib/api-client'
import type { LoginRequest, LoginResponse } from '@/types/api'

export async function login(credentials: LoginRequest) {
  const { data } = await apiClient.post<LoginResponse>('/auth/login', credentials)
  return data
}
