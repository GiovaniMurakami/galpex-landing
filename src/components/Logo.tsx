type XMarkProps = {
  className?: string
  title?: string
}

export function XMark({ className, title }: XMarkProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 320 320"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title && <title>{title}</title>}
      <path
        fill="var(--orange)"
        d="M16 53h42c7 0 12 3 16 8l86 105c6 8 6 20 0 28L74 300c-4 6-9 10-16 10H16c-9 0-13-7-8-14l82-105c5-6 5-15 0-21L8 67c-5-7-1-14 8-14Z"
      />
      <path
        fill="var(--x-ink, var(--navy))"
        d="M260 6q3-6 10-6h42q9 0 3 8L178 166q-8 8-18 2l-8-6Z"
      />
      <path
        fill="var(--x-ink, var(--navy))"
        d="M176 197 281 307c4 5 1 11-6 11h-58c-7 0-11-2-15-7l-56-75Z"
      />
    </svg>
  )
}

type LogoProps = {
  variant?: 'light' | 'dark'
  tagline?: boolean
  className?: string
}

export function Logo({ variant = 'light', tagline = true, className = '' }: LogoProps) {
  return (
    <span className={`logo logo--${variant} ${className}`} aria-label="Galpex — Conectando sua carga" role="img">
      <span className="logo__word" aria-hidden="true">
        Galpe
        <XMark className="logo__x" />
      </span>
      {tagline && (
        <span className="logo__tag" aria-hidden="true">
          Conectando sua carga
        </span>
      )}
    </span>
  )
}
