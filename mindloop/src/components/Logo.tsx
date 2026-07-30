interface LogoProps {
  outerClassName?: string
  innerClassName?: string
}

export function Logo({
  outerClassName = 'w-7 h-7',
  innerClassName = 'w-3 h-3',
}: LogoProps) {
  return (
    <div
      className={`relative flex items-center justify-center rounded-full border-2 border-foreground/60 ${outerClassName}`}
    >
      <div className={`rounded-full border border-foreground/60 ${innerClassName}`} />
    </div>
  )
}
