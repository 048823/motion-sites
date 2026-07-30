import { Mail, Twitter, Github, ChevronRight } from 'lucide-react'

const HERO_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_045634_e1c98c76-1265-4f5c-882a-4276f2080894.mp4'
const ABOUT_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_151551_992053d1-3d3e-4b8c-abac-45f22158f411.mp4'
const CTA_VIDEO =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_055729_72d66327-b59e-4ae9-bb70-de6ccb5ecdb0.mp4'

const NAV_LINKS = ['Homepage', 'Gallery', 'Buy NFT', 'FAQ', 'Contact']

const SOCIAL_ICONS = [
  { Icon: Mail, label: 'Mail' },
  { Icon: Twitter, label: 'Twitter' },
  { Icon: Github, label: 'Github' },
]

const ABOUT_PARAGRAPH =
  'A digital object fixed beyond time and place. An exploration of distance, form, and silence in space'

const NFT_CARDS = [
  {
    video:
      'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_053923_22c0a6a5-313c-474c-85ff-3b50d25e944a.mp4',
    score: '8.7/10',
  },
  {
    video:
      'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_054411_511c1b7a-fb2f-42ef-bf6c-32c0b1a06e79.mp4',
    score: '9/10',
  },
  {
    video:
      'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_055427_ac7035b5-9f3b-4289-86fc-941b2432317d.mp4',
    score: '8.2/10',
  },
]

function SocialButton({
  Icon,
  label,
}: {
  Icon: typeof Mail
  label: string
}) {
  return (
    <button
      aria-label={label}
      className="liquid-glass flex h-14 w-14 items-center justify-center rounded-[1rem] transition hover:bg-white/10"
    >
      <Icon size={20} className="text-cream" />
    </button>
  )
}

function App() {
  return (
    <>
      {/* Fixed texture overlay */}
      <div
        className="pointer-events-none fixed inset-0 z-50"
        style={{
          backgroundImage: 'url(/texture.png)',
          backgroundSize: 'cover',
          mixBlendMode: 'lighten',
          opacity: 0.6,
        }}
      />

      {/* SECTION 1: HERO */}
      <section className="relative h-screen w-full overflow-hidden rounded-b-[32px]">
        <video
          className="absolute inset-0 z-0 h-full w-full object-cover"
          src={HERO_VIDEO}
          autoPlay
          muted
          loop
          playsInline
        />

        <div className="relative z-10 mx-auto flex h-full max-w-[1831px] flex-col px-4 sm:px-6 lg:px-10">
          {/* Header */}
          <header className="flex items-center justify-between pt-6 sm:pt-8 lg:pt-10">
            <span className="font-grotesk text-[16px] uppercase text-cream">
              Orbis.Nft
            </span>

            <nav className="liquid-glass hidden rounded-[28px] px-[52px] py-[24px] lg:block">
              <ul className="flex items-center gap-10">
                {NAV_LINKS.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="font-grotesk text-[13px] uppercase text-cream transition hover:text-neon"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="hidden flex-col gap-3 lg:flex">
              {SOCIAL_ICONS.map(({ Icon, label }) => (
                <SocialButton key={label} Icon={Icon} label={label} />
              ))}
            </div>
          </header>

          {/* Hero content */}
          <div className="relative flex flex-1 flex-col justify-center">
            <div className="relative max-w-[780px] lg:ml-32">
              <h1 className="font-grotesk text-[40px] uppercase leading-[1.05] text-cream sm:text-[60px] sm:leading-[1] md:text-[75px] lg:text-[90px]">
                Beyond earth
                <br />
                and ( its ) familiar boundaries
              </h1>

              <span
                className="pointer-events-none absolute right-0 top-1/2 -rotate-1 font-condiment text-[24px] normal-case text-neon opacity-90 sm:text-[32px] md:text-[40px] lg:text-[48px]"
                style={{ mixBlendMode: 'exclusion' }}
              >
                Nft collection
              </span>
            </div>

            <div className="mt-10 flex justify-center gap-3 lg:hidden">
              {SOCIAL_ICONS.map(({ Icon, label }) => (
                <SocialButton key={label} Icon={Icon} label={label} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: ABOUT / INTRO */}
      <section className="relative min-h-screen w-full overflow-hidden">
        <video
          className="absolute inset-0 z-0 h-full w-full object-cover"
          src={ABOUT_VIDEO}
          autoPlay
          muted
          loop
          playsInline
        />

        <div className="relative z-10 mx-auto flex min-h-screen max-w-[1831px] flex-col justify-between px-4 py-16 sm:px-6 sm:py-20 md:py-24 lg:px-10">
          {/* Top row */}
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-start">
            <div className="relative inline-block">
              <h2 className="font-grotesk text-[32px] uppercase leading-[1.05] text-cream sm:text-[40px] md:text-[50px] lg:text-[60px]">
                Hello!
                <br />
                I'm orbis
              </h2>
              <span
                className="pointer-events-none absolute -bottom-2 right-0 rotate-1 font-condiment text-[36px] normal-case text-neon sm:text-[44px] md:text-[56px] lg:text-[68px]"
                style={{ mixBlendMode: 'exclusion' }}
              >
                Orbis
              </span>
            </div>

            <p className="max-w-[266px] font-mono text-[14px] uppercase text-cream sm:text-[16px]">
              {ABOUT_PARAGRAPH}
            </p>
          </div>

          {/* Bottom row */}
          <div className="flex justify-between">
            <div className="flex flex-col gap-4">
              <p className="max-w-[266px] font-mono text-[14px] uppercase text-[#010828] opacity-10 sm:text-[16px] lg:text-cream">
                {ABOUT_PARAGRAPH}
              </p>
              <p className="max-w-[266px] font-mono text-[14px] uppercase text-[#010828] opacity-10 sm:text-[16px] lg:text-cream">
                {ABOUT_PARAGRAPH}
              </p>
            </div>
            <div className="hidden flex-col gap-4 lg:flex">
              <p className="max-w-[266px] font-mono text-[14px] uppercase text-cream opacity-10 sm:text-[16px]">
                {ABOUT_PARAGRAPH}
              </p>
              <p className="max-w-[266px] font-mono text-[14px] uppercase text-cream opacity-10 sm:text-[16px]">
                {ABOUT_PARAGRAPH}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: NFT COLLECTION GRID */}
      <section className="w-full bg-[#010828]">
        <div className="mx-auto max-w-[1831px] px-4 py-16 sm:px-6 sm:py-20 md:py-24 lg:px-10">
          {/* Header row */}
          <div className="mb-12 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <h2 className="font-grotesk text-[32px] uppercase leading-[1.05] text-cream sm:text-[40px] md:text-[50px] lg:text-[60px]">
              Collection of
              <br />
              <span className="ml-12 sm:ml-24 lg:ml-32">
                <span className="font-condiment normal-case text-neon">Space</span>{' '}
                objects
              </span>
            </h2>

            <button className="flex flex-col items-start gap-3">
              <span className="flex items-end gap-3">
                <span className="font-grotesk text-[32px] uppercase leading-none text-cream sm:text-[40px] md:text-[50px] lg:text-[60px]">
                  See
                </span>
                <span className="font-grotesk text-[20px] uppercase leading-tight text-cream sm:text-[24px] md:text-[30px] lg:text-[36px]">
                  All
                  <br />
                  Creators
                </span>
              </span>
              <span className="h-[6px] w-full bg-neon sm:h-[8px] lg:h-[10px]" />
            </button>
          </div>

          {/* Card grid */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {NFT_CARDS.map((card) => (
              <div
                key={card.video}
                className="liquid-glass rounded-[32px] p-[18px] transition hover:bg-white/10"
              >
                <div className="relative w-full overflow-hidden rounded-[24px] pb-[100%]">
                  <video
                    className="absolute inset-0 h-full w-full object-cover"
                    src={card.video}
                    autoPlay
                    muted
                    loop
                    playsInline
                  />

                  <div className="liquid-glass absolute inset-x-4 bottom-4 flex items-center justify-between rounded-[20px] px-5 py-4">
                    <div>
                      <p className="font-mono text-[11px] uppercase text-cream/70">
                        Rarity score:
                      </p>
                      <p className="font-grotesk text-[16px] uppercase text-cream">
                        {card.score}
                      </p>
                    </div>
                    <button className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#b724ff] to-[#7c3aed] shadow-lg shadow-purple-500/50 transition hover:scale-110">
                      <ChevronRight size={20} className="text-white" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: CTA / FINAL */}
      <section className="relative w-full">
        <video
          className="block h-auto w-full"
          src={CTA_VIDEO}
          autoPlay
          muted
          loop
          playsInline
        />

        <div className="absolute right-0 top-1/2 max-w-full -translate-y-1/2 px-4 text-right sm:px-6 lg:pl-[15%] lg:pr-[20%]">
          <div className="relative inline-block">
            <span
              className="pointer-events-none absolute -left-4 -top-6 -translate-x-full font-condiment text-[17px] normal-case text-neon sm:text-[28px] md:text-[48px] lg:text-[68px]"
              style={{ mixBlendMode: 'exclusion' }}
            >
              Go beyond
            </span>

            <h2 className="font-grotesk text-[16px] uppercase leading-[1.1] text-cream sm:text-[24px] md:text-[40px] lg:text-[60px]">
              <span className="mb-4 block sm:mb-6 md:mb-8 lg:mb-12">Join us.</span>
              <span className="block">Reveal what's hidden.</span>
              <span className="block">Define what's next.</span>
              <span className="block">Follow the signal.</span>
            </h2>
          </div>
        </div>

        <div className="liquid-glass absolute bottom-[12%] left-[8%] flex flex-col rounded-[0.5rem] sm:bottom-[14%] sm:rounded-[0.75rem] md:bottom-[17%] md:rounded-[1rem] lg:bottom-[20%] lg:rounded-[1.25rem]">
          {SOCIAL_ICONS.map(({ Icon, label }, i) => (
            <button
              key={label}
              aria-label={label}
              className={`flex w-[14vw] items-center justify-center py-3 transition hover:bg-white/10 sm:w-[14.375rem] sm:py-4 md:w-[10.78125rem] lg:w-[16.77rem] lg:py-5 ${
                i !== SOCIAL_ICONS.length - 1 ? 'border-b border-white/10' : ''
              }`}
            >
              <Icon size={20} className="text-cream" />
            </button>
          ))}
        </div>
      </section>
    </>
  )
}

export default App
