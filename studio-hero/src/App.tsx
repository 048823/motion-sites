import { useState } from 'react'
import { motion, type Variants } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'

const ACCENT = '#5E0ED7'
const EASE = [0.22, 1, 0.36, 1] as const

const fadeDown: Variants = {
  hidden: { opacity: 0, y: -20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: EASE },
  }),
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: EASE },
  }),
}

const wordVariant: Variants = {
  hidden: { y: '110%' },
  visible: (i: number) => ({
    y: 0,
    transition: { delay: 0.4 + i * 0.14, duration: 0.7, ease: EASE },
  }),
}

const navLinks = ['Story', 'Expertise', 'Studios', 'Feedback']

const stats = [
  { value: '300', label: 'CRAFTED\nBRANDS' },
  { value: '200', label: 'DIGITAL\nPRODUCTS' },
  { value: '100', label: 'VENTURES\nFUNDED' },
]

const headingWords = ['Fearless', 'Vision', 'Delivered']

function Logo() {
  return (
    <div
      className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
      style={{ border: `2px solid ${ACCENT}` }}
    >
      <div className="w-[10px] h-[10px] rounded-full" style={{ backgroundColor: ACCENT }} />
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div
      className="relative min-h-screen w-full flex flex-col overflow-hidden"
      style={{ fontFamily: "'Inter', sans-serif" }}
    >
      <video
        className="absolute inset-0 z-0 w-full h-full object-cover"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260517_222138_3e3205be-3364-417b-a64a-bfe087acbec4.mp4"
        autoPlay
        muted
        loop
        playsInline
      />

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between px-5 sm:px-8 md:px-12 pt-5 md:pt-6">
        <motion.div custom={0} initial="hidden" animate="visible" variants={fadeDown}>
          <Logo />
        </motion.div>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.a
              key={link}
              href="#"
              custom={i + 1}
              initial="hidden"
              animate="visible"
              variants={fadeDown}
              className="text-sm font-semibold tracking-widest uppercase text-black"
            >
              {link}
            </motion.a>
          ))}
        </div>

        <motion.button
          type="button"
          custom={5}
          initial="hidden"
          animate="visible"
          variants={fadeDown}
          onClick={() => setMenuOpen(true)}
          className="w-9 h-9 rounded-full bg-black flex flex-col items-center justify-center gap-1"
          aria-label="Open menu"
        >
          <span className="w-4 h-0.5 bg-white" />
          <span className="w-4 h-0.5 bg-white" />
          <span className="w-4 h-0.5 bg-white" />
        </motion.button>
      </nav>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-white flex flex-col px-5 sm:px-8 md:px-12 pt-5 md:pt-6 pb-8 md:pb-12">
          <div className="flex items-center justify-between">
            <Logo />
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="w-9 h-9 rounded-full bg-black flex items-center justify-center"
              aria-label="Close menu"
            >
              <X size={18} color="#fff" />
            </button>
          </div>

          <div className="flex flex-col gap-8 mt-16">
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="text-3xl font-semibold tracking-widest uppercase text-black"
              >
                {link}
              </a>
            ))}
          </div>

          <a
            href="#"
            className="mt-auto flex items-center gap-2 text-xl font-semibold tracking-widest uppercase w-fit"
            style={{ color: ACCENT }}
          >
            Work With Us
            <ArrowUpRight size={22} />
          </a>
        </div>
      )}

      {/* Stats row */}
      <div className="relative z-10 flex-1 flex items-center justify-end px-5 sm:px-8 md:px-12 py-8 md:py-0">
        <div className="flex gap-5 sm:gap-8 md:gap-10">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.value}
              custom={i + 2}
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="text-right"
            >
              <div
                className="font-semibold text-black"
                style={{ fontSize: 'clamp(1.5rem, 5vw, 3.5rem)' }}
              >
                <span style={{ color: ACCENT, fontSize: '0.5em' }}>+</span>
                {stat.value}
              </div>
              <div className="text-[10px] sm:text-xs md:text-sm font-semibold tracking-widest uppercase text-black whitespace-pre-line leading-tight">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Bottom section */}
      <div className="relative z-10 flex flex-col gap-6 md:gap-12 px-5 sm:px-8 md:px-12 pb-8 md:pb-12">
        {/* Row A */}
        <div className="flex items-center justify-between gap-4">
          <motion.p
            custom={5}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-[10px] sm:text-xs md:text-sm font-semibold tracking-widest uppercase text-black max-w-[130px] sm:max-w-[160px] md:max-w-xs"
          >
            Shaping Bold
            <br />
            Visions Into Power
            <br />
            For Your Tribe
          </motion.p>

          <motion.a
            href="#"
            custom={6}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="flex items-center gap-2 text-base sm:text-xl md:text-2xl font-semibold tracking-widest uppercase whitespace-nowrap"
            style={{ color: ACCENT }}
          >
            Work With Us
            <ArrowUpRight className="w-[18px] h-[18px] sm:w-[22px] sm:h-[22px]" />
          </motion.a>
        </div>

        {/* Row B */}
        <div className="flex items-end justify-between gap-3 sm:gap-4">
          <motion.div
            custom={7}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="w-[120px] sm:w-[180px] md:w-[280px] shrink-0"
          >
            <p className="text-[9px] sm:text-xs md:text-sm font-semibold tracking-widest uppercase text-left md:text-right text-black">
              Creative Studios Built Around Elevating Your Vision Into Striking Reality
            </p>
          </motion.div>

          <h1
            className="font-semibold uppercase text-black text-right"
            style={{ fontSize: 'clamp(2rem, 9vw, 9rem)', lineHeight: 0.88 }}
          >
            {headingWords.map((word, i) => (
              <span key={word} className="block overflow-hidden">
                <motion.span
                  custom={i}
                  initial="hidden"
                  animate="visible"
                  variants={wordVariant}
                  className="block"
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>
        </div>
      </div>
    </div>
  )
}

export default App
