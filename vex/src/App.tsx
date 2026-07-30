import FadeIn from './components/FadeIn'
import AnimatedHeading from './components/AnimatedHeading'
import Reveal from './components/Reveal'
import arrowIcon from './assets/arrow.svg'

const HERO_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260403_050628_c4e32401-fab4-4a27-b7a8-6e9291cd5959.mp4'
const PILLAR_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260421_072701_f6a01abb-eb30-4559-9d6e-774362defbc3.mp4'
const HOW_WE_WORK_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_102608_5fa1187d-9ac6-44fb-82ab-54376200abc0.mp4'
const CTA_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260429_114316_1c7889ad-2885-410e-b493-98119fee0ddb.mp4'

const navLinks = [
  { label: 'Story', href: '#story' },
  { label: 'Investing', href: '#investing' },
  { label: 'Building', href: '#building' },
  { label: 'Advisory', href: '#advisory' },
]

function App() {
  const year = new Date().getFullYear()

  return (
    <main className="overflow-hidden bg-black text-white">
      {/* ============ SECTION ONE — HERO ============ */}
      <section className="relative flex min-h-[100svh] flex-col overflow-hidden">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={HERO_VIDEO}
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
        />

        <header className="relative z-10 px-6 pt-6 md:px-12 lg:px-16">
          <nav
            aria-label="Primary"
            className="liquid-glass flex items-center justify-between rounded-xl px-4 py-2"
          >
            <a
              href="#"
              aria-label="VEX home"
              className="relative z-10 text-2xl font-semibold tracking-tight"
            >
              VEX
            </a>

            <div className="relative z-10 hidden items-center gap-8 md:flex">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm transition-colors hover:text-gray-300"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <a
              href="#chat"
              className="relative z-10 rounded-lg bg-white px-6 py-2 text-sm font-medium text-black transition-colors hover:bg-gray-100"
            >
              Start a Chat
            </a>
          </nav>
        </header>

        <div className="relative z-10 flex flex-1 flex-col justify-end px-6 pb-12 md:px-12 lg:px-16 lg:pb-16">
          <div className="lg:grid lg:grid-cols-2 lg:items-end">
            <div>
              <AnimatedHeading text={'Shaping tomorrow\nwith vision and action.'} />

              <FadeIn delay={800} duration={1000}>
                <p className="mb-5 max-w-2xl text-base text-gray-300 md:text-lg">
                  We back visionaries and craft ventures that define what comes next.
                </p>
              </FadeIn>

              <FadeIn delay={1200} duration={1000}>
                <div className="flex flex-wrap gap-4">
                  <a
                    href="#chat"
                    className="rounded-lg bg-white px-8 py-3 font-medium text-black transition-colors hover:bg-gray-100"
                  >
                    Start a Chat
                  </a>
                  <a
                    href="#story"
                    className="liquid-glass relative rounded-lg border border-white/20 px-8 py-3 font-medium text-white transition-colors hover:bg-white hover:text-black"
                  >
                    <span className="relative z-10">Explore Now</span>
                  </a>
                </div>
              </FadeIn>
            </div>

            <FadeIn
              delay={1400}
              duration={1000}
              className="mt-6 flex items-end justify-start lg:mt-0 lg:justify-end"
            >
              <div className="liquid-glass rounded-xl border border-white/20 px-6 py-3">
                <p className="relative z-10 text-lg font-light md:text-xl lg:text-2xl">
                  Investing. Building. Advisory.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ============ SECTION TWO — OUR STORY ============ */}
      <section
        id="story"
        className="relative overflow-hidden border-t border-white/10 px-6 py-20 md:px-12 md:py-28 lg:px-16 lg:py-36"
      >
        <div className="ambient-orb ambient-orb-left" aria-hidden="true" />

        <Reveal className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-stretch gap-16 lg:flex-row lg:gap-24 xl:gap-36">
          <div className="flex flex-1 flex-col justify-center">
            <p className="section-label mb-7">Our story</p>

            <h2 className="story-heading">
              Progress belongs to those who can see beyond the obvious—and <em>move</em>{' '}
              before the path is clear.
            </h2>

            <div className="mt-10 max-w-2xl space-y-5 text-base font-light leading-relaxed text-white/45 md:text-lg">
              <p>
                VEX is an investment and venture platform built for people creating
                meaningful change. We bring capital, craft, and conviction to one table.
              </p>
              <p>
                Our model is intentionally hands-on. We work alongside founders and
                leaders, turning expansive ideas into focused, durable action.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-4 border-t border-white/15 pt-7">
              <div className="story-value">
                <span className="story-value-index">01</span>
                <p>Capital</p>
              </div>
              <div className="story-value">
                <span className="story-value-index">02</span>
                <p>Craft</p>
              </div>
              <div className="story-value">
                <span className="story-value-index">03</span>
                <p>Conviction</p>
              </div>
            </div>
          </div>

          <div className="flex shrink-0 items-center justify-center lg:w-[44%] lg:justify-end">
            <video
              className="story-video-mask"
              src={HERO_VIDEO}
              autoPlay
              loop
              muted
              playsInline
              aria-hidden="true"
            />
          </div>
        </Reveal>
      </section>

      {/* ============ SECTION THREE — THREE WAYS FORWARD ============ */}
      <section className="relative px-6 py-20 md:px-12 md:py-28 lg:px-16 lg:py-36">
        <Reveal className="mx-auto max-w-[1400px]">
          <p className="section-label text-center">What we do</p>
          <h2 className="mb-14 mt-5 text-center text-4xl font-light tracking-[-0.04em] md:mb-20 md:text-5xl">
            Three ways forward.
          </h2>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {/* Card 1 — Investing */}
            <article id="investing" className="pillar-card pillar-card-padded">
              <div className="pillar-glow pillar-glow-1" aria-hidden="true" />
              <div className="pillar-content">
                <div>
                  <p className="section-label">Investing</p>
                  <p className="mt-4 text-5xl font-light text-white/15" aria-hidden="true">
                    01
                  </p>
                  <h3 className="mt-6 text-2xl font-normal leading-snug tracking-tight text-white md:text-3xl">
                    Capital for the uncommon.
                  </h3>
                </div>
                <div>
                  <p className="pillar-copy pillar-copy-1">
                    We partner early with category-defining founders and stay close
                    through every inflection point.
                  </p>
                  <ul className="pillar-details">
                    <li>
                      Pre-seed to Series A <span aria-hidden="true">→</span>
                    </li>
                    <li>
                      Global perspective <span aria-hidden="true">→</span>
                    </li>
                    <li>
                      Long-term conviction <span aria-hidden="true">→</span>
                    </li>
                  </ul>
                </div>
              </div>
            </article>

            {/* Card 2 — Building */}
            <article id="building" className="pillar-card pillar-card-2">
              <div className="pillar-video-region">
                <video
                  className="absolute inset-0 h-full w-full object-cover"
                  src={PILLAR_VIDEO}
                  autoPlay
                  loop
                  muted
                  playsInline
                  aria-hidden="true"
                />
                <div className="pillar-video-fade" aria-hidden="true" />
              </div>
              <div className="pillar-content pillar-card-2-content">
                <div>
                  <p className="section-label">Building</p>
                  <p className="mt-4 text-5xl font-light text-white/15" aria-hidden="true">
                    02
                  </p>
                  <h3 className="mt-6 text-2xl font-normal leading-snug tracking-tight text-white md:text-3xl">
                    From first principle to first customer.
                  </h3>
                </div>
                <div>
                  <p className="pillar-copy pillar-copy-2">
                    Our venture studio turns sharp insights into enduring companies,
                    combining craft, speed, and operating depth.
                  </p>
                  <ul className="pillar-details">
                    <li>
                      Venture design <span aria-hidden="true">→</span>
                    </li>
                    <li>
                      Product and brand <span aria-hidden="true">→</span>
                    </li>
                    <li>
                      Go-to-market <span aria-hidden="true">→</span>
                    </li>
                  </ul>
                </div>
              </div>
            </article>

            {/* Card 3 — Advisory */}
            <article id="advisory" className="pillar-card pillar-card-padded">
              <div className="pillar-glow pillar-glow-3" aria-hidden="true" />
              <div className="pillar-content">
                <div>
                  <p className="section-label">Advisory</p>
                  <p className="mt-4 text-5xl font-light text-white/15" aria-hidden="true">
                    03
                  </p>
                  <h3 className="mt-6 text-2xl font-normal leading-snug tracking-tight text-white md:text-3xl">
                    Clarity at consequential moments.
                  </h3>
                </div>
                <div>
                  <p className="pillar-copy pillar-copy-3">
                    We help ambitious teams sharpen strategy, unlock growth, and navigate
                    the decisions that shape what comes next.
                  </p>
                  <ul className="pillar-details">
                    <li>
                      Growth strategy <span aria-hidden="true">→</span>
                    </li>
                    <li>
                      Transformation <span aria-hidden="true">→</span>
                    </li>
                    <li>
                      Strategic narrative <span aria-hidden="true">→</span>
                    </li>
                  </ul>
                </div>
              </div>
            </article>
          </div>
        </Reveal>
      </section>

      {/* ============ SECTION FOUR — HOW WE WORK ============ */}
      <section className="principles-hero">
        <video
          className="absolute inset-0 h-full w-full object-cover object-right md:object-center"
          src={HOW_WE_WORK_VIDEO}
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
        />
        <div className="principles-vignette" aria-hidden="true" />

        <Reveal className="relative z-10 flex min-h-[100svh] flex-col px-5 pb-8 pt-12 sm:px-8 sm:pb-12 sm:pt-16 md:px-16 md:pb-16 md:pt-20 lg:px-24">
          <div>
            <p className="section-label">How we work</p>
            <h2 className="principles-heading mt-4">
              Built around
              <br />
              conviction.
            </h2>
          </div>

          <div className="flex-1" />

          <div className="principles-panel">
            <div className="mb-5 flex flex-col justify-between gap-3 border-b border-white/10 pb-5 md:flex-row md:items-end">
              <p className="max-w-xl text-xl font-light text-white md:text-2xl">
                A simple operating system for doing ambitious work well.
              </p>
              <p className="section-label">Three principles</p>
            </div>

            <div className="grid flex-1 grid-cols-1 gap-3 md:grid-cols-3">
              <div className="principle-column">
                <div className="flex items-start justify-between">
                  <span className="text-xs text-white/40">01</span>
                  <span className="principle-mark" aria-hidden="true">
                    ✓
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-normal text-white">Stay curious</h3>
                  <p className="mt-2 text-sm font-light leading-relaxed text-white/55">
                    We ask better questions before reaching for familiar answers.
                  </p>
                </div>
              </div>

              <div className="principle-column">
                <div className="flex items-start justify-between">
                  <span className="text-xs text-white/40">02</span>
                  <span className="principle-mark" aria-hidden="true">
                    ✓
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-normal text-white">Move with intent</h3>
                  <p className="mt-2 text-sm font-light leading-relaxed text-white/55">
                    Speed matters most when every action compounds toward a clear
                    outcome.
                  </p>
                </div>
              </div>

              <div className="principle-column">
                <div className="flex items-start justify-between">
                  <span className="text-xs text-white/40">03</span>
                  <span className="principle-mark" aria-hidden="true">
                    ✓
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-normal text-white">Build for endurance</h3>
                  <p className="mt-2 text-sm font-light leading-relaxed text-white/55">
                    We value the durable over the fashionable and partnership over
                    transaction.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ============ SECTION FIVE — CTA AND FOOTER ============ */}
      <section
        id="chat"
        className="cta-stage relative flex min-h-[115svh] flex-col overflow-hidden px-5 pb-5 pt-16 sm:px-8 sm:pb-8 md:px-12 md:pt-24 lg:px-16"
      >
        <video
          className="absolute inset-0 h-full w-full object-cover"
          src={CTA_VIDEO}
          autoPlay
          loop
          muted
          playsInline
          aria-hidden="true"
        />
        <div className="cta-stage-vignette" aria-hidden="true" />

        <Reveal className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col">
          <div className="grid items-end gap-12 lg:grid-cols-2">
            <div>
              <p className="section-label mb-4">Start a conversation</p>
              <h2 className="cta-heading">What will you shape next?</h2>
            </div>

            <div className="flex flex-col items-start lg:items-end">
              <p className="mb-8 max-w-md text-lg font-light leading-relaxed text-white/70">
                Whether you&rsquo;re building, investing, or reimagining what&rsquo;s
                possible, we&rsquo;d like to hear where you&rsquo;re headed.
              </p>
              <a
                href="mailto:hello@vex.ventures"
                className="group inline-flex items-center gap-6 rounded-xl bg-white px-6 py-3 font-medium text-black transition-colors hover:bg-gray-100"
              >
                Start a Chat
                <img
                  src={arrowIcon}
                  alt=""
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>
            </div>
          </div>

          <div className="flex-1" />

          <footer className="footer-glass w-full rounded-3xl p-6 text-white/70 md:p-10">
            <div className="mb-10 grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
              <div className="flex items-center gap-4 md:col-span-5">
                <div className="footer-mark">V</div>
                <span className="text-2xl font-semibold tracking-tight text-white">
                  VEX
                </span>
              </div>
              <div className="flex items-center md:col-span-7 md:justify-end">
                <p className="max-w-md text-left text-xl font-light leading-snug text-white md:text-right md:text-2xl">
                  Investing. Building. Advisory.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-5 border-t border-white/10 pt-6 text-xs uppercase tracking-[0.16em] text-white/40 md:flex-row md:items-center md:justify-between">
              <span>© {year} VEX</span>
              <span className="footer-line" aria-hidden="true" />
            </div>
          </footer>
        </Reveal>
      </section>
    </main>
  )
}

export default App
