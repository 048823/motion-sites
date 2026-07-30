import { useRef } from 'react'
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'

const MISSION_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_132944_a0d124bb-eaa1-4082-aa30-2310efb42b4b.mp4'

const paragraph1 =
  "We're building a space where curiosity meets clarity — where readers find depth, writers find reach, and every newsletter becomes a conversation worth having."

const paragraph2 =
  'A platform where content, community, and insight flow together — with less noise, less friction, and more meaning for everyone involved.'

const highlightWords = new Set(['curiosity', 'meets', 'clarity'])

function normalize(word: string) {
  return word.toLowerCase().replace(/[^a-z]/g, '')
}

interface WordProps {
  word: string
  progress: MotionValue<number>
  range: [number, number]
  highlighted: boolean
}

function Word({ word, progress, range, highlighted }: WordProps) {
  const opacity = useTransform(progress, range, [0.15, 1])
  return (
    <motion.span
      style={{ opacity }}
      className={highlighted ? 'text-foreground' : 'text-hero-subtitle'}
    >
      {word}{' '}
    </motion.span>
  )
}

interface ScrollTextProps {
  text: string
  progress: MotionValue<number>
  startAt: number
  span: number
  className: string
  highlight?: boolean
}

function ScrollText({ text, progress, startAt, span, className, highlight }: ScrollTextProps) {
  const words = text.split(' ')
  return (
    <p className={className}>
      {words.map((word, i) => {
        const start = startAt + (i / words.length) * span
        const end = startAt + ((i + 1) / words.length) * span
        return (
          <Word
            key={`${word}-${i}`}
            word={word}
            progress={progress}
            range={[start, end]}
            highlighted={Boolean(highlight) && highlightWords.has(normalize(word))}
          />
        )
      })}
    </p>
  )
}

export function Mission() {
  const container = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start 0.85', 'start 0.15'],
  })

  return (
    <section ref={container} className="px-6 pb-32 pt-0 md:pb-44">
      <div className="mx-auto mb-16 flex justify-center">
        <video
          className="h-[320px] w-[320px] rounded-full object-cover md:h-[500px] md:w-[500px] lg:h-[800px] lg:w-[800px]"
          src={MISSION_VIDEO_URL}
          autoPlay
          loop
          muted
          playsInline
        />
      </div>

      <div className="mx-auto max-w-4xl text-center">
        <ScrollText
          text={paragraph1}
          progress={scrollYProgress}
          startAt={0}
          span={0.6}
          highlight
          className="text-2xl font-medium tracking-[-1px] md:text-4xl lg:text-5xl"
        />
        <ScrollText
          text={paragraph2}
          progress={scrollYProgress}
          startAt={0.6}
          span={0.4}
          className="mt-10 text-xl font-medium md:text-2xl lg:text-3xl"
        />
      </div>
    </section>
  )
}
