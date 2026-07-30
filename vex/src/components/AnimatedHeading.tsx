import { useEffect, useState } from 'react'

interface AnimatedHeadingProps {
  text: string
  className?: string
}

const CHAR_DELAY = 30
const START_DELAY = 200

function AnimatedHeading({ text, className = '' }: AnimatedHeadingProps) {
  const [visible, setVisible] = useState(false)
  const lines = text.split('\n')

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(true), START_DELAY)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <h1
      className={`mb-4 text-4xl font-normal text-white md:text-5xl lg:text-6xl xl:text-7xl ${className}`}
      style={{ letterSpacing: '-0.04em' }}
    >
      {lines.map((line, lineIndex) => (
        <span key={lineIndex} className="block whitespace-nowrap">
          {line.split('').map((char, charIndex) => (
            <span
              key={charIndex}
              className="inline-block"
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateX(0)' : 'translateX(-18px)',
                transition: 'opacity 500ms ease-out, transform 500ms ease-out',
                transitionDelay: `${lineIndex * line.length * CHAR_DELAY + charIndex * CHAR_DELAY}ms`,
              }}
            >
              {char === ' ' ? ' ' : char}
            </span>
          ))}
        </span>
      ))}
    </h1>
  )
}

export default AnimatedHeading
