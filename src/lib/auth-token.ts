const KEY = 'crowd.token'
const listeners = new Set<() => void>()
const notify = () => listeners.forEach((listener) => listener())

export const authToken = {
  get: () => sessionStorage.getItem(KEY),
  set: (token: string) => {
    sessionStorage.setItem(KEY, token)
    notify()
  },
  clear: () => {
    sessionStorage.removeItem(KEY)
    notify()
  },
  subscribe: (listener: () => void) => {
    listeners.add(listener)
    return () => {
      listeners.delete(listener)
    }
  },
}
