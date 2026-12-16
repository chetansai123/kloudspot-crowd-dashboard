import { isAxiosError } from 'axios'

export class ApiError extends Error {
  status?: number
  timedOut: boolean

  constructor(message: string, status?: number, timedOut = false) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.timedOut = timedOut
  }
}

export function toApiError(error: unknown): ApiError {
  if (!isAxiosError<{ errorMessage?: string; message?: string }>(error)) {
    return new ApiError('Something went wrong. Please try again.')
  }
  if (error.code === 'ECONNABORTED') {
    return new ApiError('The server took too long to respond. Please try again.', undefined, true)
  }
  if (!error.response) {
    return new ApiError('Cannot reach the server. Check your connection and try again.')
  }
  const { data, status } = error.response
  return new ApiError(
    data?.errorMessage ?? data?.message ?? `Request failed with status ${status}.`,
    status,
  )
}
