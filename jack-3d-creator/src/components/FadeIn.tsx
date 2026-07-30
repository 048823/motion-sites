import { useMemo, type CSSProperties, type ElementType, type ReactNode } from 'react'
import { motion } from 'framer-motion'

// Cubic-bezier easing shared by every FadeIn reveal.
const EASE = [0.25, 0.1, 0.25, 1] as const

interface FadeInProps {
  children?: ReactNode
  delay?: number
  duration?: number
  x?: number
  y?: number
  as?: ElementType
  className?: string
  style?: CSSProperties
  [key: string]: unknown
}

/**
 * Scroll-reveal wrapper: fades + slides children in the first time they
 * enter the viewport. Renders as `as` (default "div") via motion.create()
 * so any tag/component can be animated with the same component.
 */
export default function FadeIn({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  as = 'div',
  className,
  style,
  ...rest
}: FadeInProps) {
  // `as` is dynamic (h1, p, nav, img, ...) so the motion component must be
  // created for whichever tag is requested rather than using motion.div etc.
  // ponytail: cast through any — a fully generic polymorphic motion type here
  // buys nothing for an internal wrapper used a dozen ways in this project.
  const MotionTag = useMemo(() => motion.create(as as never), [as]) as never as typeof motion.div

  return (
    <MotionTag
      className={className}
      style={style}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: '50px', amount: 0 }}
      transition={{ delay, duration, ease: EASE }}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}
