import { AxiosError, type InternalAxiosRequestConfig } from 'axios'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { apiClient } from '@/lib/api-client'
import { authToken } from '@/lib/auth-token'

const storage = new Map<string, string>()
vi.stubGlobal('sessionStorage', {
  getItem: (key: string) => storage.get(key) ?? null,
  setItem: (key: string, value: string) => storage.set(key, value),
  removeItem: (key: string) => storage.delete(key),
})

function failWith(status: number, beforeResponse?: () => void) {
  return (config: InternalAxiosRequestConfig) => {
    beforeResponse?.()
    const response = { status, statusText: '', headers: {}, config, data: { message: 'Nope' } }
    return Promise.reject(new AxiosError('failed', undefined, config, null, response))
  }
}

describe('api client session handling', () => {
  beforeEach(() => storage.clear())

  it.each([401, 403])('signs out when the server answers %i', async (status) => {
    authToken.set('expired')
    await expect(apiClient.get('/sites', { adapter: failWith(status) })).rejects.toThrow('Nope')
    expect(authToken.get()).toBeNull()
  })

  it('stays signed in on a server error', async () => {
    authToken.set('valid')
    await expect(apiClient.get('/sites', { adapter: failWith(500) })).rejects.toThrow()
    expect(authToken.get()).toBe('valid')
  })

  it('ignores a late rejection of a previous token', async () => {
    authToken.set('old')
    const adapter = failWith(403, () => authToken.set('new'))
    await expect(apiClient.get('/sites', { adapter })).rejects.toThrow()
    expect(authToken.get()).toBe('new')
  })
})
