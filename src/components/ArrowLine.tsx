type ArrowLineProps = {
  className?: string
}

/** Seta do X aberta em linha fina — elemento gráfico de apoio da marca. */
export function ArrowLine({ className }: ArrowLineProps) {
  return (
    <svg className={className} viewBox="0 0 400 220" fill="none" aria-hidden="true">
      <path
        d="M2 2 186 196c8 9 20 9 28 0L398 2"
        stroke="var(--orange)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  )
}
