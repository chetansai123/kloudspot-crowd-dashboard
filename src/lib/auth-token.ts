import { createEmitter } from '@/lib/emitter'

const KEY = 'crowd.token'
const { notify, subscribe } = createEmitter()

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
  subscribe,
}
