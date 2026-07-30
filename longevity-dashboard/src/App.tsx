import { useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUp, HelpCircle } from 'lucide-react'
import AnimatedElement from './AnimatedElement'
import RulerTicker from './RulerTicker'
import useBiologicalAge from './useBiologicalAge'

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_044635_8daabe05-1a5c-491c-920f-4b0bd8f04812.mp4'
const LOGO_URL =
  'https://polo-pecan-73837341.figma.site/_assets/v11/f73360d8fc2d33f2b5a4bfb1fa4935fca355946f.svg'
const AVATAR_URL =
  'https://polo-pecan-73837341.figma.site/_assets/v11/745de561b3ebfa8634a3483efc95f21feedd96c9.png'
const AGE_CARD_BG =
  'https://polo-pecan-73837341.figma.site/_assets/v11/d8d9bd498347ea96ca4d675a624c8d90e06786e7.png'
const INSIGHTS_BG =
  'https://polo-pecan-73837341.figma.site/_assets/v11/94903fdf21e145cd4ba873c15fc03251c0600ee5.png'
const ACTION_PLAN_BG =
  'https://polo-pecan-73837341.figma.site/_assets/v11/0c38fdb8a933b0da384a5a3f8b0d9986bb919838.png'

function App() {
  const age = useBiologicalAge()
  const [videoLoaded, setVideoLoaded] = useState(false)
  const [snapshotExpanded, setSnapshotExpanded] = useState(false)

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-surface-900 font-sans">
      <video
        className="absolute inset-0 w-full h-full object-cover z-0"
        style={{
          opacity: videoLoaded ? 1 : 0,
          transition: 'opacity 1500ms ease',
        }}
        src={VIDEO_URL}
        autoPlay
        muted
        loop
        playsInline
        onCanPlay={() => setVideoLoaded(true)}
      />

      <div className="absolute inset-0 z-[1] bg-black/20" />

      {/* Navigation */}
      <nav className="px-5 sm:px-8 lg:px-12 pt-6 sm:pt-8 relative z-10 flex items-start justify-between">
        <AnimatedElement direction="down" delay={100}>
          <img src={LOGO_URL} alt="Logo" width={160} height={40} />
        </AnimatedElement>

        <AnimatedElement direction="down" delay={150} className="absolute left-1/2 top-8 sm:top-10 -translate-x-1/2">
          <button
            type="button"
            aria-label="Help"
            className="flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-black/20 text-white hover:bg-black/30 transition-colors"
          >
            <HelpCircle size={18} strokeWidth={1.5} />
          </button>
        </AnimatedElement>

        <AnimatedElement direction="down" delay={200} className="flex items-center gap-3 sm:gap-4">
          <span className="hidden md:block text-xl sm:text-3xl lg:text-[42px] font-bold text-white text-right">
            Benjamin Carter
          </span>
          <img
            src={AVATAR_URL}
            alt="Benjamin Carter"
            className="w-11 h-16 sm:w-16 sm:h-16 lg:w-[72px] lg:h-[72px] rounded-full object-cover"
          />
        </AnimatedElement>
      </nav>

      {/* Content wrapper */}
      <div className="relative z-10 flex flex-col xl:flex-row xl:items-end xl:justify-between xl:absolute xl:bottom-0 xl:left-0 xl:right-0 px-5 sm:px-8 lg:px-12 pb-6 sm:pb-8 lg:pb-12 gap-8 xl:gap-0 mt-10 xl:mt-0">
        {/* Left side: age card + badge + ruler */}
        <div className="flex flex-col items-center xl:items-start">
          <AnimatedElement direction="up" delay={300}>
            <div className="relative overflow-hidden rounded-[24px] sm:rounded-[32px] lg:rounded-[40px] w-full sm:w-[520px] lg:w-[620px] h-[420px] sm:h-[500px] lg:h-[550px] flex items-center justify-center">
              <div
                className="absolute inset-[-5%] animate-spin-bg"
                style={{
                  backgroundImage: `url(${AGE_CARD_BG})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              />

              <div className="relative z-10 flex flex-col items-center text-center">
                <AnimatedElement direction="up" delay={600}>
                  <p className="text-gray-200 text-base sm:text-lg md:text-[22px] font-medium">
                    Estimated
                    <br />
                    Biological Age
                  </p>
                </AnimatedElement>

                <AnimatedElement direction="up" delay={800}>
                  <span className="text-[72px] sm:text-[100px] lg:text-[132px] font-semibold leading-[0.85] tracking-tight font-['Inter'] tabular-nums text-white">
                    {age}
                  </span>
                </AnimatedElement>
              </div>
            </div>
          </AnimatedElement>

          <AnimatedElement direction="up" delay={1000} className="mt-4 sm:mt-5">
            <span className="inline-block border border-[#EFCE96]/50 bg-[#EFCE96]/20 text-white text-xs sm:text-sm font-medium tracking-wide px-4 sm:px-6 py-2 rounded-full">
              3 Years Younger
            </span>
          </AnimatedElement>

          <RulerTicker />
        </div>

        {/* Right side: 4 info cards */}
        <div className="flex flex-col gap-4 sm:gap-[20px] w-full xl:w-auto">
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-[20px]">
            <AnimatedElement direction="right" delay={500} className="w-full sm:w-auto">
              <div className="w-full xl:w-[260px] h-[130px] sm:h-[144px] rounded-[16px] sm:rounded-[20px] p-4 sm:p-5 flex flex-col justify-between bg-[#2F2F2F]/60 backdrop-blur-[52px] hover:bg-[#2F2F2F]/70 transition-colors duration-300">
                <h3 className="text-white text-base sm:text-lg font-semibold">
                  Upcoming Activities
                </h3>
                <div className="flex items-center justify-between">
                  <span className="text-white/55 text-[11px] sm:text-[12px]">4 events</span>
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-black">
                    <ArrowRight size={16} className="text-white" />
                  </span>
                </div>
              </div>
            </AnimatedElement>

            <AnimatedElement direction="right" delay={650} className="w-full sm:w-auto">
              <div
                className="w-full xl:w-[260px] h-[130px] sm:h-[144px] rounded-[16px] sm:rounded-[20px] p-4 sm:p-5 flex flex-col justify-between hover:brightness-110 transition-[filter] duration-300"
                style={{
                  backgroundImage: `url(${INSIGHTS_BG})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              >
                <h3 className="text-white text-base sm:text-lg font-semibold">Your Insights</h3>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center bg-white text-black rounded-full px-3 h-6 sm:h-7 text-[12px] sm:text-[14px] font-medium">
                    8 Risks
                  </span>
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white">
                    <ArrowRight size={16} className="text-black" />
                  </span>
                </div>
              </div>
            </AnimatedElement>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-[20px]">
            <AnimatedElement direction="right" delay={800} className="w-full sm:w-auto">
              <div
                className={`w-full xl:w-[260px] rounded-[16px] sm:rounded-[20px] p-4 sm:p-5 flex flex-col justify-between transition-all duration-300 ease-in-out cursor-pointer sm:h-[144px] ${
                  snapshotExpanded
                    ? 'bg-white text-black xl:h-[280px]'
                    : 'bg-[#2F2F2F]/60 backdrop-blur-[52px] text-white xl:h-[144px]'
                }`}
                onMouseEnter={() => setSnapshotExpanded(true)}
                onMouseLeave={() => setSnapshotExpanded(false)}
                onClick={() => setSnapshotExpanded((prev) => !prev)}
              >
                <div>
                  <h3 className="text-base sm:text-lg font-semibold">Your Health Snapshot</h3>
                  {snapshotExpanded ? (
                    <p className="mt-2 text-sm leading-relaxed">
                      With a biological age of 28, your body is performing like a young, energetic
                      you. Keep fueling it with movement, nourishing food, quality rest, and a calm
                      mind - so you can stay strong, sharp, and unstoppable.
                    </p>
                  ) : (
                    <p className="mt-1 text-[11px] sm:text-[12px] text-white/55">
                      Recommendations
                    </p>
                  )}
                </div>
                <div className="flex justify-end">
                  {snapshotExpanded ? (
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[#F0F0F0]">
                      <ArrowDown size={16} className="text-black" />
                    </span>
                  ) : (
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-black">
                      <ArrowUp size={16} className="text-white" />
                    </span>
                  )}
                </div>
              </div>
            </AnimatedElement>

            <AnimatedElement direction="right" delay={950} className="w-full sm:w-auto">
              <div
                className="w-full xl:w-[260px] h-[130px] sm:h-[144px] rounded-[16px] sm:rounded-[20px] p-4 sm:p-5 flex flex-col justify-between hover:brightness-110 transition-[filter] duration-300"
                style={{
                  backgroundImage: `url(${ACTION_PLAN_BG})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              >
                <h3 className="text-white text-base sm:text-lg font-semibold">Action Plan</h3>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center bg-white text-black rounded-full px-3 h-6 sm:h-7 text-[12px] sm:text-[14px] font-medium">
                    Details
                  </span>
                  <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white">
                    <ArrowRight size={16} className="text-black" />
                  </span>
                </div>
              </div>
            </AnimatedElement>
          </div>
        </div>
      </div>
    </section>
  )
}

export default App
