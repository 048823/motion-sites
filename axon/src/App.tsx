const navLinks = ['Features', 'Plans', 'Security', 'About']

function App() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex flex-col">
      <video
        className="absolute inset-0 z-0 w-full h-[130%] object-cover object-top"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260714_113715_c7e0daa0-8bdd-4486-a2da-040901f8f0ea.mp4"
        autoPlay
        muted
        loop
        playsInline
      />

      <nav className="relative z-10 flex justify-center px-4 pt-4 md:pt-6">
        <div className="flex items-center gap-8 rounded-xl bg-white/70 px-4 py-3 shadow-sm backdrop-blur-md md:px-6">
          <svg
            width="24"
            height="24"
            viewBox="0 0 256 256"
            fill="#1B133C"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M 256 256 L 128 256 L 0 128 L 128 128 Z" />
            <path d="M 256 128 L 128 128 L 0 0 L 128 0 Z" />
          </svg>

          <div className="hidden items-center gap-6 sm:flex">
            {navLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="text-sm font-medium text-[#1B133C]/80 transition hover:text-[#1B133C]"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <div className="relative z-10 mt-8 flex flex-col items-center px-4 text-center md:mt-16">
        <div className="mb-6 inline-flex items-center gap-2 rounded-xl border border-[#1B133C]/10 bg-white/70 px-4 py-2 text-sm font-medium backdrop-blur-sm">
          <span className="flex h-5 w-5 items-center justify-center rounded bg-orange-500 text-xs font-bold text-white">
            Y
          </span>
          Funded by Y Combinator
        </div>

        <h1 className="font-['Instrument_Serif'] text-4xl sm:text-5xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight text-[#1B133C] max-w-4xl">
          Deploy digital workers
          <br />
          for mundane workflows
        </h1>

        <p className="mt-5 sm:mt-6 max-w-3xl text-xs sm:text-sm md:text-base leading-relaxed text-[#1B133C]/70">
          Eliminate your tedious browser work and 10x your team's capacity.
          Put intelligent agents on every routine process so you grow faster
          and deliver more for clients — effortlessly.
        </p>

        <button className="mt-7 sm:mt-8 rounded-xl bg-[#FEFEFE] px-6 sm:px-8 py-3 sm:py-3.5 text-sm font-semibold text-[#1B133C] shadow-[0px_4px_12px_rgba(0,0,0,0.15)] transition-all duration-300 hover:shadow-[0px_6px_16px_rgba(0,0,0,0.2)]">
          Get Early Access
        </button>
      </div>
    </section>
  )
}

export default App
