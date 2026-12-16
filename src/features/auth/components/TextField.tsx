import { useId, type InputHTMLAttributes, type ReactNode } from 'react'

type Props = InputHTMLAttributes<HTMLInputElement> & { label: string; action?: ReactNode }

export function TextField({ label, action, ...inputProps }: Props) {
  const id = useId()

  return (
    <div className="relative">
      <label
        htmlFor={id}
        className="absolute -top-2 left-2.5 bg-white px-1.5 text-xs leading-4 text-muted"
      >
        {label}
      </label>
      <input
        id={id}
        className={`h-12 w-full rounded border border-line pl-4 text-sm font-medium aria-invalid:border-down ${action ? 'pr-12' : 'pr-4'}`}
        {...inputProps}
      />
      {action && <span className="absolute inset-y-0 right-1 flex items-center">{action}</span>}
    </div>
  )
}
