import { useEffect, useRef } from 'react'
import { ArrowRight } from 'lucide-react'

const navLinks = [
  { label: 'Home', active: true },
  { label: 'Studio', active: false },
  { label: 'About', active: false },
  { label: 'Journal', active: false },
  { label: 'Reach Us', active: false },
]

const pills = [
  { number: '01', label: 'Multichannel' },
  { number: '02', label: 'Integrated' },
  { number: '03', label: 'Auditable' },
]

function App() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const handleEnded = () => video.pause()
    video.addEventListener('ended', handleEnded)
    video.play().catch(() => {})

    return () => video.removeEventListener('ended', handleEnded)
  }, [])

  return (
    <div className="bg-white min-h-screen">
      <nav className="relative z-20 max-w-7xl mx-auto px-8 py-6 flex items-center justify-between">
        <div className="font-serif text-3xl tracking-tight text-[#000000]">
          Aethera<sup className="text-xs align-super">®</sup>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href="#"
              className={`text-sm transition-colors duration-200 hover:text-black ${
                link.active ? 'text-[#000000]' : 'text-[#6F6F6F]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <button className="rounded-full px-6 py-2.5 text-sm bg-[#000000] text-white hover:scale-[1.03] transition-transform duration-200">
          Begin Journey
        </button>
      </nav>

      <div className="relative flex flex-col items-center">
        <div className="relative w-full min-h-[60vh] sm:min-h-[65vh] md:min-h-[70vh] flex flex-col items-center">
          <video
            ref={videoRef}
            className="absolute left-0 w-full h-full object-contain"
            style={{
              top: '50%',
              transform: 'translateY(-50%)',
              filter: 'brightness(1) contrast(1.2)',
            }}
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260715_112512_f3b7a972-83dd-4401-9c4b-f08d3733f5ca.mp4"
            muted
            playsInline
            preload="auto"
          />

          <div
            className="relative z-10 flex flex-col items-center text-center pt-16 sm:pt-20 md:pt-28 px-4 sm:px-6"
            style={{ marginTop: '-70px' }}
          >
            <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl lg:text-8xl leading-[1.1] tracking-tighter text-[#191919] font-normal">
              Forge trust,
              <br />
              drive results.
            </h1>

            <p className="mt-5 sm:mt-6 md:mt-8 max-w-sm sm:max-w-md text-sm md:text-base text-[#191919]/70 leading-relaxed px-2">
              Intelligent AI agents designed for today's lending companies —
              software that manages every borrower touchpoint via phone,
              text, and email.
            </p>

            <button className="mt-6 sm:mt-8 md:mt-10 px-6 sm:px-8 py-3 sm:py-3.5 bg-[#191919] text-white text-sm font-medium rounded-lg hover:bg-[#191919]/90 transition-colors duration-200">
              Get Started
            </button>
          </div>
        </div>

        <div className="relative z-10 w-full max-w-7xl px-4 sm:px-8 -mt-8 sm:-mt-12 md:-mt-16">
          <div className="bg-white/90 backdrop-blur-sm border border-gray-200 pt-8 sm:pt-12 md:pt-16 px-5 sm:px-8 md:px-12 pb-0 shadow-sm flex flex-col overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-16">
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#191919]/50 font-medium">
                  How do we help?
                </p>
                <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl font-normal leading-tight tracking-tight text-[#191919] font-serif">
                  Dialogues that
                  <br className="hidden sm:block" />
                  spark progress
                </h2>
              </div>

              <div className="flex items-end">
                <p className="text-sm md:text-[15px] text-[#191919]/70 leading-relaxed">
                  Conversational AI made for compliant financial
                  organizations. Agents that carry a real dialogue, tie into
                  the tools you use, and document their actions.
                </p>
              </div>
            </div>

            <div className="mt-6 sm:mt-8 md:mt-10 h-px bg-gray-200 w-full" />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 mt-6 sm:mt-8 md:mt-10">
              {pills.map((pill) => (
                <div
                  key={pill.number}
                  className="group flex items-center justify-between bg-[#F4F3F3] px-4 sm:px-6 py-3.5 sm:py-4 hover:bg-[#eaeaea] transition-all duration-200 cursor-pointer"
                >
                  <span>
                    <span className="text-[#191919]/40">{pill.number}</span>
                    <span className="text-[#191919]/30 mx-2">/</span>
                    <span className="font-medium">{pill.label}</span>
                  </span>
                  <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-gray-700 group-hover:translate-x-0.5 transition-all duration-200" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
