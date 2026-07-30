import { useEffect, useState } from 'react'
import { X } from 'lucide-react'

const BG_IMAGE =
  'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260729_022513_486985a2-ac8c-4278-91a8-071dcd9fcaff.png&w=1280&q=85'

const FRONT_IMAGE =
  'https://stone-expand-60400629.figma.site/_assets/v11/8da570354e86aa0d44ac3e4aa335a72c8e750d68.png'

const NAV_LINKS = ['Story', 'Jobs', 'Message']
const SOCIAL_LINKS = ['Instagram', 'TikTok', 'YouTube']

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <section className="relative h-[100dvh] w-full overflow-hidden">
      {/* Background image */}
      <img
        src={BG_IMAGE}
        alt=""
        className="anim-fade-in absolute inset-0 h-full w-full object-cover"
      />

      {/* Marquee name */}
      <div
        className="anim-fade-up absolute inset-x-0 top-[16vh] z-10 overflow-hidden sm:top-[14vh]"
        style={{ animationDelay: '500ms' }}
      >
        <div className="marquee flex w-max whitespace-nowrap font-hn text-[16vh] leading-none text-cream sm:text-[26vh]">
          <span className="pr-[6vw]">Marcus &mdash; Bennet&nbsp;</span>
          <span className="pr-[6vw]">Marcus &mdash; Bennet&nbsp;</span>
        </div>
      </div>

      {/* Cream rule */}
      <div className="anim-line absolute inset-x-6 bottom-[5.5rem] z-10 h-0.5 bg-cream sm:inset-x-10 sm:bottom-28" />

      {/* Footer */}
      <footer className="absolute inset-x-0 bottom-0 z-30 flex items-end justify-between px-6 pb-5 font-hn text-xs leading-relaxed text-cream sm:z-10 sm:px-10 sm:pb-8 sm:text-sm">
        <div className="anim-fade-up" style={{ animationDelay: '1400ms' }}>
          <p>Visuals Composer</p>
          <p>Digital Crafter</p>
          <p>Obsessed by The Office</p>
        </div>
        <div className="anim-fade-up text-right" style={{ animationDelay: '1550ms' }}>
          <p>A homage to</p>
          <p>Marcus Holloway</p>
        </div>
      </footer>

      {/* Front portrait cutout */}
      <img
        src={FRONT_IMAGE}
        alt="Portrait"
        className="anim-rise-in pointer-events-none absolute inset-0 z-20 h-full w-full object-cover"
      />

      {/* Header */}
      <header className="absolute inset-x-0 top-0 z-30 flex items-start justify-between px-6 pt-6 sm:px-10 sm:pt-8">
        <a
          href="#"
          className="anim-fade-up font-hn text-lg tracking-wide text-cream"
          style={{ animationDelay: '800ms' }}
        >
          Marcus
        </a>

        <div className="hidden items-start gap-16 sm:flex lg:gap-24">
          <span className="anim-fade-up text-sm text-cream" style={{ animationDelay: '900ms' }}>
            2025
          </span>

          <nav className="flex flex-col gap-0.5 text-sm">
            {NAV_LINKS.map((label, i) => (
              <a
                key={label}
                href="#"
                className="anim-fade-up text-cream transition-opacity duration-300 hover:opacity-60"
                style={{ animationDelay: `${1000 + i * 80}ms` }}
              >
                {label}
              </a>
            ))}
          </nav>

          <nav className="flex flex-col gap-0.5 text-sm">
            {SOCIAL_LINKS.map((label, i) => (
              <a
                key={label}
                href="#"
                className="anim-fade-up text-cream transition-opacity duration-300 hover:opacity-60"
                style={{ animationDelay: `${1150 + i * 80}ms` }}
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      {/* Mobile hamburger (sibling of header so its z-50 isn't trapped inside header's own z-30 stacking context) */}
      <button
        type="button"
        onClick={() => setMenuOpen((v) => !v)}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        className="anim-fade-up absolute right-6 top-6 z-50 flex h-10 w-10 items-center justify-center border-0 p-0 sm:hidden"
        style={{ animationDelay: '900ms' }}
      >
        <span className="relative h-4 w-6">
          <span
            className={`absolute left-0 top-0 h-[1.5px] w-6 bg-cream transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
              menuOpen ? 'translate-y-[7px] rotate-45' : 'translate-y-0 rotate-0'
            }`}
          />
          <span
            className={`absolute left-0 top-1/2 h-[1.5px] w-6 -translate-y-1/2 bg-cream transition-opacity duration-300 ${
              menuOpen ? 'opacity-0' : 'opacity-100'
            }`}
          />
          <span
            className={`absolute bottom-0 left-0 h-[1.5px] w-6 bg-cream transition-all duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
              menuOpen ? '-translate-y-[7px] -rotate-45' : 'translate-y-0 rotate-0'
            }`}
          />
        </span>
      </button>

      {/* Mobile drawer backdrop */}
      <div
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-500 sm:hidden ${
          menuOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />

      {/* Mobile drawer panel */}
      <div
        className={`fixed inset-y-0 right-0 z-40 h-full w-[80%] max-w-sm overflow-y-auto bg-[#141414] px-8 py-10 transition-transform duration-[600ms] ease-[cubic-bezier(0.76,0,0.24,1)] sm:hidden ${
          menuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <button
          type="button"
          onClick={() => setMenuOpen(false)}
          aria-label="Close menu"
          className={`absolute right-6 top-6 border-0 p-0 transition-all duration-300 ${
            menuOpen ? 'rotate-0 opacity-100' : 'rotate-90 opacity-0'
          }`}
          style={{ transitionDelay: menuOpen ? '300ms' : '0ms' }}
        >
          <X size={26} strokeWidth={1.5} className="text-cream" />
        </button>

        <nav className="mt-20">
          <p
            className={`text-xs uppercase tracking-[0.2em] text-cream/50 transition-all duration-500 ${
              menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
            }`}
            style={{ transitionDelay: menuOpen ? '250ms' : '0ms' }}
          >
            Site Index
          </p>
          <ul className="mt-6 flex flex-col gap-3">
            {NAV_LINKS.map((label, i) => (
              <li key={label}>
                <a
                  href="#"
                  className={`inline-block text-4xl text-cream transition-all duration-500 ${
                    menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
                  }`}
                  style={{ transitionDelay: menuOpen ? `${300 + i * 80}ms` : '0ms' }}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-14">
          <p
            className={`text-xs uppercase tracking-[0.2em] text-cream/50 transition-all duration-500 ${
              menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
            style={{ transitionDelay: menuOpen ? '500ms' : '0ms' }}
          >
            Find Me
          </p>
          <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2">
            {SOCIAL_LINKS.map((label, i) => (
              <a
                key={label}
                href="#"
                className={`text-sm text-cream transition-all duration-500 ${
                  menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                }`}
                style={{ transitionDelay: menuOpen ? `${550 + i * 60}ms` : '0ms' }}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default App
