import { useRef, type CSSProperties } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'

interface AnimatedTextProps {
  text: string
  className?: string
  style?: CSSProperties
}

/**
 * Character-by-character scroll-reveal. Tracks scroll progress of the
 * paragraph itself (offset ['start 0.8', 'end 0.2']) and fades each
 * character from opacity 0.2 to 1 based on its position in the string.
 */
export default function AnimatedText({ text, className, style }: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  })

  const characters = text.split('')

  return (
    <p ref={ref} className={className} style={style}>
      {characters.map((char, i) => {
        const start = i / characters.length
        const end = start + 1 / characters.length
        return <AnimatedChar key={i} char={char} progress={scrollYProgress} range={[start, end]} />
      })}
    </p>
  )
}

function AnimatedChar({
  char,
  progress,
  range,
}: {
  char: string
  progress: MotionValue<number>
  range: [number, number]
}) {
  const opacity = useTransform(progress, range, [0.2, 1])
  // A literal space collapses to zero width inside its own inline-block
  // formatting context, so word breaks use a non-breaking space instead.
  const display = char === ' ' ? ' ' : char

  return (
    <span className="relative inline-block">
      <span className="invisible">{display}</span>
      <motion.span className="absolute left-0 top-0" style={{ opacity }}>
        {display}
      </motion.span>
    </span>
  )
}
