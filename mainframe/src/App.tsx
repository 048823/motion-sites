import { useEffect, useRef, useState } from 'react';
import { useTypewriter } from './useTypewriter';

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260530_042513_df96a13b-6155-4f6e-8b93-c9dee66fba08.mp4';

const SENSITIVITY = 0.8;

const NAV_LINKS = ['Labs', 'Studio', 'Openings', 'Shop'];

const PILLS = [
  'Pitch us an idea',
  'Come work here',
  'Send a brief hello',
  'See how we operate',
];

/* Small copy icon — two overlapping rectangles */
function CopyIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.2" stroke="currentColor" strokeWidth="1" />
      <rect x="1.5" y="1.5" width="7" height="7" rx="1.2" stroke="currentColor" strokeWidth="1" fill="none" />
    </svg>
  );
}

export default function App() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [pillsVisible, setPillsVisible] = useState(false);

  const { displayed, done } = useTypewriter(
    'Glad you stopped in. Good taste tends to find us. Now, what are we building?'
  );

  // Pills appear 400ms after load, independent of typewriter.
  useEffect(() => {
    const id = window.setTimeout(() => setPillsVisible(true), 400);
    return () => window.clearTimeout(id);
  }, []);

  // Mouse-scrub video with seek-flood prevention.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;

    let prevX: number | null = null;
    let targetTime = 0;
    let seeking = false;

    const doSeek = () => {
      if (!video.duration) return;
      const clamped = Math.max(0, Math.min(targetTime, video.duration));
      if (Math.abs(clamped - video.currentTime) < 0.001) return;
      seeking = true;
      video.currentTime = clamped;
    };

    const onSeeked = () => {
      seeking = false;
      const clamped = Math.max(0, Math.min(targetTime, video.duration || 0));
      // queue another seek only if the target has moved on
      if (Math.abs(clamped - video.currentTime) > 0.001) doSeek();
    };

    const onMove = (e: MouseEvent) => {
      if (!video.duration) return;
      const currentX = e.clientX;
      if (prevX === null) {
        prevX = currentX;
        return;
      }
      const delta = currentX - prevX;
      prevX = currentX;
      targetTime = Math.max(
        0,
        Math.min(
          targetTime + (delta / window.innerWidth) * SENSITIVITY * video.duration,
          video.duration
        )
      );
      if (!seeking) doSeek();
    };

    video.addEventListener('seeked', onSeeked);
    window.addEventListener('mousemove', onMove);

    // make sure a frame is shown without autoplaying
    const onLoaded = () => {
      try {
        video.currentTime = 0;
      } catch {
        /* noop */
      }
    };
    video.addEventListener('loadeddata', onLoaded);

    return () => {
      video.removeEventListener('seeked', onSeeked);
      video.removeEventListener('loadeddata', onLoaded);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  const copyEmail = () => {
    navigator.clipboard?.writeText('hello@mainframe.co').catch(() => {});
  };

  return (
    <>
      {/* Background video (fixed, scrubbed) */}
      <video
        ref={videoRef}
        src={VIDEO_URL}
        muted
        playsInline
        preload="auto"
        className="fixed inset-0 z-0 h-full w-full"
        style={{ objectFit: 'cover', objectPosition: '70% center' }}
      />

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-10 flex items-center justify-between px-5 sm:px-8 py-4 sm:py-5">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <span
            className="text-[21px] sm:text-[26px] tracking-tight text-black"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Mainframe(R)
          </span>
          <span
            className="text-[25px] sm:text-[30px] text-black select-none"
            style={{ letterSpacing: '-0.02em' }}
          >
            ✳︎
          </span>
        </div>

        {/* Desktop links */}
        <div className="hidden md:flex items-center text-[23px] text-black">
          {NAV_LINKS.map((link, i) => (
            <span key={link}>
              <a href="#" className="hover:opacity-60 transition-opacity">
                {link}
              </a>
              {i < NAV_LINKS.length - 1 && <span>,&nbsp;</span>}
            </span>
          ))}
        </div>

        {/* Desktop CTA */}
        <a
          href="#"
          className="hidden md:inline text-[23px] text-black underline underline-offset-2 hover:opacity-60 transition-opacity"
        >
          Get in touch
        </a>

        {/* Mobile hamburger */}
        <button
          className="flex flex-col gap-[5px] md:hidden"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <span
            className="w-6 h-[2px] bg-black transition-all duration-300"
            style={menuOpen ? { transform: 'translateY(7px) rotate(45deg)' } : undefined}
          />
          <span
            className="w-6 h-[2px] bg-black transition-all duration-300"
            style={menuOpen ? { opacity: 0 } : undefined}
          />
          <span
            className="w-6 h-[2px] bg-black transition-all duration-300"
            style={menuOpen ? { transform: 'translateY(-7px) rotate(-45deg)' } : undefined}
          />
        </button>
      </nav>

      {/* Mobile overlay */}
      <div
        className="fixed inset-0 z-[9] flex flex-col justify-center items-start gap-8 px-8 bg-white/95 backdrop-blur-sm transition-opacity duration-300 md:hidden"
        style={{
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? 'auto' : 'none',
        }}
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link}
            href="#"
            onClick={() => setMenuOpen(false)}
            className="text-[32px] font-medium text-black"
          >
            {link}
          </a>
        ))}
        <a
          href="#"
          onClick={() => setMenuOpen(false)}
          className="text-[32px] font-medium text-black underline underline-offset-2"
        >
          Get in touch
        </a>
      </div>

      {/* Hero */}
      <section className="relative z-[1] flex h-screen flex-col justify-end pb-12 md:justify-center md:pb-0 px-5 sm:px-8 md:px-10 overflow-hidden">
        <div className="max-w-xl relative z-10">
          {/* Blurred intro label */}
          <div
            className="pointer-events-none select-none mb-5 sm:mb-6"
            style={{
              fontSize: 'clamp(18px, 4vw, 26px)',
              lineHeight: 1.3,
              fontWeight: 400,
              color: '#000',
              filter: 'blur(4px)',
            }}
          >
            Hey there, meet A.R.I.A,
            <br />
            Mainframe's Adaptive Response Interface Agent
          </div>

          {/* Typewriter */}
          <p
            className="text-black mb-5 sm:mb-6"
            style={{
              fontSize: 'clamp(18px, 4vw, 26px)',
              lineHeight: 1.35,
              fontWeight: 400,
              minHeight: 54,
            }}
          >
            {displayed}
            {!done && (
              <span className="cursor-blink inline-block w-[2px] h-[1.1em] bg-black align-middle ml-[2px]" />
            )}
          </p>

          {/* Action pills */}
          <div
            className="flex flex-wrap gap-y-1"
            style={{
              opacity: pillsVisible ? 1 : 0,
              transform: pillsVisible ? 'translateY(0)' : 'translateY(8px)',
              transition: 'opacity 0.4s ease, transform 0.4s ease',
            }}
          >
            {PILLS.map((label) => (
              <button
                key={label}
                className="inline-flex items-center justify-center bg-white text-black border border-black/10 rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-black hover:text-white transition-colors duration-200"
              >
                {label}
              </button>
            ))}

            {/* Outline email pill */}
            <button
              onClick={copyEmail}
              className="inline-flex items-center justify-center gap-2 sm:gap-3 text-white bg-transparent border border-white rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-white hover:text-black transition-colors duration-200"
            >
              <span>
                Reach us: <span className="underline underline-offset-1">hello@mainframe.co</span>
              </span>
              <CopyIcon />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
