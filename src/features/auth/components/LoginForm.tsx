import { useMutation } from '@tanstack/react-query'
import { Eye, EyeOff } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { z } from 'zod'
import { login } from '@/features/auth/api'
import { authToken } from '@/lib/auth-token'

const schema = z.object({
  email: z.string().trim().min(1, 'Enter your login ID.'),
  password: z.string().min(1, 'Enter your password.'),
})

const inputClass = 'w-full rounded-md border border-line px-3 py-3 text-sm aria-invalid:border-down'

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false)
  const [validationError, setValidationError] = useState<string>()
  const mutation = useMutation({
    mutationFn: login,
    onSuccess: ({ token }) => authToken.set(token),
  })
  const error = validationError ?? mutation.error?.message

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const result = schema.safeParse(Object.fromEntries(new FormData(event.currentTarget)))
    setValidationError(result.error?.issues[0].message)
    if (result.success) mutation.mutate(result.data)
    else mutation.reset()
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-4 p-5">
      <label className="grid gap-1 text-xs text-muted">
        Log In *
        <input
          name="email"
          type="text"
          autoComplete="username"
          aria-invalid={Boolean(error)}
          className={`${inputClass} text-ink`}
        />
      </label>
      <label className="grid gap-1 text-xs text-muted">
        Password *
        <span className="relative">
          <input
            name="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            aria-invalid={Boolean(error)}
            className={`${inputClass} pr-11 text-ink`}
          />
          <button
            type="button"
            onClick={() => setShowPassword((value) => !value)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="absolute inset-y-0 right-0 grid w-11 place-content-center text-muted"
          >
            {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
          </button>
        </span>
      </label>
      {error && (
        <p role="alert" className="text-sm text-down">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={mutation.isPending}
        className="rounded-md bg-brand py-3 font-medium text-white hover:bg-brand-dark disabled:opacity-70"
      >
        {mutation.isPending ? 'Logging in…' : 'Login'}
      </button>
    </form>
  )
}
