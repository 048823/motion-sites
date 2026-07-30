import { motion } from 'framer-motion'
import iconChatgpt from '@/assets/icon-chatgpt.svg'
import iconPerplexity from '@/assets/icon-perplexity.svg'
import iconGoogle from '@/assets/icon-google.svg'
import { fadeUp } from '@/lib/animations'

const platforms = [
  {
    icon: iconChatgpt,
    name: 'ChatGPT',
    description: 'Conversational search that answers directly, citing sources instead of ranking links.',
  },
  {
    icon: iconPerplexity,
    name: 'Perplexity',
    description: 'Real-time answer engine built for research, summarizing the web in a single response.',
  },
  {
    icon: iconGoogle,
    name: 'Google AI',
    description: 'AI Overviews now sit above the fold, reshaping how discovery starts on the open web.',
  },
]

export function SearchChanged() {
  return (
    <section className="px-6 pb-6 pt-52 text-center md:pb-9 md:pt-64">
      <motion.h2
        {...fadeUp(0)}
        className="mx-auto max-w-4xl text-5xl md:text-7xl lg:text-8xl"
      >
        Search has <span className="font-serif italic">changed.</span> Have you?
      </motion.h2>

      <motion.p
        {...fadeUp(0.1)}
        className="mx-auto mb-24 mt-6 max-w-2xl text-lg text-muted-foreground"
      >
        AI answer engines are replacing the search results page. Readers ask
        a question once and never see your link — unless you're already part
        of the answer.
      </motion.p>

      <div className="mx-auto mb-20 grid max-w-5xl grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
        {platforms.map((platform, i) => (
          <motion.div
            key={platform.name}
            {...fadeUp(0.1 * i)}
            className="flex flex-col items-center"
          >
            <img
              src={platform.icon}
              alt={platform.name}
              className="mb-4 h-[200px] w-[200px] object-contain"
            />
            <h3 className="text-base font-semibold">{platform.name}</h3>
            <p className="mt-2 max-w-xs text-sm text-muted-foreground">
              {platform.description}
            </p>
          </motion.div>
        ))}
      </div>

      <p className="text-sm text-muted-foreground">
        If you don't answer the questions, someone else will.
      </p>
    </section>
  )
}
