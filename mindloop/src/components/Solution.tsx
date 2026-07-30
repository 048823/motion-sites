import { motion } from 'framer-motion'
import { fadeUp } from '@/lib/animations'

const SOLUTION_VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_125119_8e5ae31c-0021-4396-bc08-f7aebeb877a2.mp4'

const features = [
  {
    title: 'Curated Feed',
    description: 'A single stream of writers and topics worth your attention, ranked by relevance instead of noise.',
  },
  {
    title: 'Writer Tools',
    description: 'Everything needed to draft, edit, and publish a newsletter that reads like it belongs.',
  },
  {
    title: 'Community',
    description: 'Replies, threads, and discussion that turn every issue into an ongoing conversation.',
  },
  {
    title: 'Distribution',
    description: 'Reach readers directly in their inbox and across the platforms where they already search.',
  },
]

export function Solution() {
  return (
    <section className="border-t border-border/30 px-6 py-32 md:py-44">
      <div className="mx-auto max-w-5xl text-center">
        <motion.span
          {...fadeUp(0)}
          className="block text-xs uppercase tracking-[3px] text-muted-foreground"
        >
          SOLUTION
        </motion.span>

        <motion.h2
          {...fadeUp(0.1)}
          className="mx-auto mt-4 max-w-3xl text-4xl md:text-6xl"
        >
          The platform for <span className="font-serif italic">meaningful</span> content
        </motion.h2>

        <motion.video
          {...fadeUp(0.2)}
          className="mx-auto mt-16 aspect-[3/1] w-full rounded-2xl object-cover"
          src={SOLUTION_VIDEO_URL}
          autoPlay
          loop
          muted
          playsInline
        />

        <div className="mt-20 grid grid-cols-1 gap-12 text-left sm:grid-cols-2 md:grid-cols-4 md:gap-8">
          {features.map((feature, i) => (
            <motion.div key={feature.title} {...fadeUp(0.1 * i)}>
              <h3 className="text-base font-semibold">{feature.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
