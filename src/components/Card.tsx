import type { ReactNode } from 'react'

type Props = { title?: string; legend?: ReactNode; className?: string; children: ReactNode }

export function Card({ title, legend, className = '', children }: Props) {
  return (
    <section className={`rounded-lg bg-white p-4 ${className}`}>
      {title && (
        <header className="mb-3 flex items-center justify-between gap-4">
          <h3 className="font-medium">{title}</h3>
          {legend}
        </header>
      )}
      {children}
    </section>
  )
}
