import { useState } from 'react'
import { Fingerprint, Menu, X } from 'lucide-react'

const NAV_LINKS = ['Service', 'Solutions', 'Billing', 'Story']

const LOGOS: {
  name: string
  fontFamily: string
  fontWeight: number
  letterSpacing?: string
}[] = [
  { name: 'Payro', fontFamily: 'Space Grotesk', fontWeight: 700 },
  { name: 'Harbor Bank', fontFamily: 'Playfair Display', fontWeight: 600 },
  { name: 'Ledgerwise', fontFamily: 'Archivo', fontWeight: 700 },
  { name: 'NovaPay', fontFamily: 'Syne', fontWeight: 700 },
  { name: 'Finch.Money', fontFamily: 'IBM Plex Mono', fontWeight: 600 },
  { name: 'MERIDIAN', fontFamily: 'Oswald', fontWeight: 500, letterSpacing: '0.18em' },
  { name: 'Centavo', fontFamily: 'DM Serif Display', fontWeight: 400 },
]

function Plus() {
  return (
    <svg
      width="11"
      height="11"
      viewBox="0 0 11 11"
      fill="none"
      className="text-black/40"
      aria-hidden="true"
    >
      <path d="M5.5 0V11M0 5.5H11" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}

function Divider() {
  return (
    <div className="relative left-1/2 z-20 w-screen -translate-x-1/2">
      <div className="h-px w-full bg-line" />
      <div className="pointer-events-none absolute inset-0 mx-auto flex max-w-[1180px] items-center justify-between">
        <Plus />
        <Plus />
      </div>
    </div>
  )
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="relative z-30 flex h-16 items-center justify-between px-5 sm:px-8">
      <div className="flex items-center gap-2">
        <Fingerprint className="h-5 w-5" strokeWidth={2.25} />
        <span className="text-[17px] font-medium tracking-tight">Veridia</span>
      </div>

      <nav className="hidden items-center gap-8 md:flex">
        {NAV_LINKS.map((link) => (
          <a
            key={link}
            href="#"
            className="text-[13px] text-ink/80 transition hover:text-ink"
          >
            {link}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-3">
        <button
          type="button"
          className="rounded-full border border-ink/25 px-4 py-1.5 text-[13px] transition-colors hover:bg-ink hover:text-cream"
        >
          Access
        </button>
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle menu"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/25 md:hidden"
        >
          {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {menuOpen && (
        <div className="absolute inset-x-0 top-16 w-full bg-cream">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href="#"
              onClick={() => setMenuOpen(false)}
              className="block border-t border-line px-5 py-3.5 text-[14px]"
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <video
        className="absolute inset-0 h-full w-full origin-bottom scale-[1.15] select-none object-cover object-bottom"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260613_002942_7c1c78bb-33cc-4714-bab9-57a7608e2d70.mp4"
        autoPlay
        muted
        loop
        playsInline
      />

      <div className="relative z-10 px-5 pb-8 pt-10 text-center sm:pt-14">
        <h1 className="mx-auto max-w-3xl text-3xl leading-[1.15] tracking-[-0.035em] sm:text-4xl md:text-[44px]">
          <span className="block">One unified biometric validation</span>
          <span className="block text-moss">engine for safer online banking</span>
        </h1>
      </div>

      <Divider />

      <div className="h-[300px] sm:h-[400px] md:h-[480px]" />
    </section>
  )
}

function CTASection() {
  return (
    <section className="px-5 pb-14 pt-8 text-center sm:pt-10">
      <p className="mx-auto max-w-xs text-[13px] leading-relaxed text-ink/70 sm:max-w-sm">
        Effortless onboarding, fraud prevention, and identity checks for modern banks and fintech
        platforms.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          className="rounded-full bg-ink px-5 py-2.5 text-[13px] text-cream transition-transform duration-200 hover:scale-[1.03] hover:bg-black"
        >
          Get your beta invite
        </button>
        <button
          type="button"
          className="rounded-full bg-black/[0.06] px-5 py-2.5 text-[13px] text-ink transition-colors duration-200 hover:bg-black/10"
        >
          Speak with sales
        </button>
      </div>
    </section>
  )
}

function LogoTicker() {
  return (
    <section className="flex flex-wrap items-center gap-x-10 gap-y-6 px-5 py-10 sm:justify-between sm:px-10">
      {LOGOS.map((logo) => (
        <span
          key={logo.name}
          style={{
            fontFamily: logo.fontFamily,
            fontWeight: logo.fontWeight,
            letterSpacing: logo.letterSpacing,
          }}
          className="text-lg text-[#9d9a90] transition-colors hover:text-ink sm:text-xl"
        >
          {logo.name}
        </span>
      ))}
    </section>
  )
}

function App() {
  return (
    <div className="relative mx-auto flex min-h-screen max-w-[1180px] flex-col overflow-x-hidden border-x border-line bg-cream">
      <Header />
      <Divider />
      <Hero />
      <CTASection />
      <Divider />
      <LogoTicker />
      <Divider />
      <div className="min-h-[64px] flex-1" />
    </div>
  )
}

export default App
