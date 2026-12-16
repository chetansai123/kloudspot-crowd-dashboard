import { useMutation } from '@tanstack/react-query'
import { Eye, EyeOff } from 'lucide-react'
import { useId, useState, type FormEvent } from 'react'
import { z } from 'zod'
import { login } from '@/features/auth/api'
import { TextField } from '@/features/auth/components/TextField'
import { authToken } from '@/lib/auth-token'

const schema = z.object({
  email: z.string().trim().min(1, 'Enter your login ID.'),
  password: z.string().min(1, 'Enter your password.'),
})

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false)
  const [validationError, setValidationError] = useState<string>()
  const mutation = useMutation({
    mutationFn: login,
    retry: (failureCount, { status }) => !status && failureCount < 1,
    onSuccess: ({ token }) => authToken.set(token),
  })
  const error = validationError ?? mutation.error?.message
  const rejected = Boolean(validationError) || mutation.error?.status === 401
  const errorId = useId()
  const fieldProps = {
    'aria-invalid': rejected,
    'aria-required': true,
    'aria-describedby': error ? errorId : undefined,
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const result = schema.safeParse(Object.fromEntries(new FormData(event.currentTarget)))
    setValidationError(result.error?.issues[0].message)
    if (result.success) mutation.mutate(result.data)
    else mutation.reset()
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-5 p-5 pt-6">
      <TextField
        label="Log In *"
        name="email"
        type="text"
        autoComplete="username"
        {...fieldProps}
      />
      <TextField
        label="Password *"
        name="password"
        type={showPassword ? 'text' : 'password'}
        autoComplete="current-password"
        {...fieldProps}
        action={
          <button
            type="button"
            onClick={() => setShowPassword((value) => !value)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="grid size-10 place-content-center"
          >
            {showPassword ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
          </button>
        }
      />
      {error && (
        <p id={errorId} role="alert" className="text-sm text-down">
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
