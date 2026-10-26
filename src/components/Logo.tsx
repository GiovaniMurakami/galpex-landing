import { LOGO_BLADES, LOGO_ORANGE, LOGO_VIEWBOX, LOGO_WORD, X_BLADES, X_ORANGE, X_VIEWBOX } from './logoPaths'

type XMarkProps = {
  className?: string
  title?: string
}

export function XMark({ className, title }: XMarkProps) {
  return (
    <svg
      className={className}
      viewBox={X_VIEWBOX}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
    >
      {title && <title>{title}</title>}
      <path fill="var(--orange)" d={X_ORANGE} />
      <path fill="var(--x-ink, var(--navy))" d={X_BLADES} />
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
      <svg className="logo__svg" viewBox={LOGO_VIEWBOX} aria-hidden="true">
        <path fill="currentColor" d={LOGO_WORD} />
        <path fill="currentColor" d={LOGO_BLADES} />
        <path fill="var(--orange)" d={LOGO_ORANGE} />
      </svg>
      {tagline && (
        <span className="logo__tag" aria-hidden="true">
          Conectando sua carga
        </span>
      )}
    </span>
  )
}
