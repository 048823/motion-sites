import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { ArrowRightCircle, Zap, LockKeyhole, Fingerprint, Menu, X } from 'lucide-react';

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260606_131516_eca35265-ea66-4fbd-8d52-22aae6e1a503.mp4';

const NAV_LINKS = ['Vault', 'Plans', 'Install', 'News', 'Help'];

const TEXT = '#192837';
const ACCENT = '#7342E2';
const LOGIN_BG = '#F2F2EE';

/* Shared fade-up variant for hero elements */
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

/* Inline geometric logo */
function Logo() {
  return (
    <svg width="32" height="32" viewBox="0 0 256 256" fill="#192837" aria-label="Logo">
      <path d="M 64 128 L 64.5 128 L 32 95 L 0 64 L 0 0 L 64 0 L 128 64 L 128 64.5 L 161 32 L 192 0 L 256 0 L 256 64 L 192 128 L 128 128 L 128 192 L 96 223 L 63.5 256 L 0 256 L 0 192 Z M 256 192 L 224 223 L 191.5 256 L 128 256 L 128 192 L 192 128 L 256 128 Z" />
    </svg>
  );
}

const inlineIcon: React.CSSProperties = {
  display: 'inline',
  verticalAlign: 'middle',
  position: 'relative',
  top: -2,
  margin: '0 4px',
  color: '#192837',
};

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Ensure Chrome autoplay: muted must be a real DOM property before play().
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = true;
    v.defaultMuted = true;
    const p = v.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        const retry = () => {
          v.muted = true;
          v.play().catch(() => {});
        };
        v.addEventListener('loadeddata', retry, { once: true });
      });
    }
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Background video */}
      <video
        ref={videoRef}
        className="absolute inset-0 z-0 w-full h-full object-cover"
        src={VIDEO_URL}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />

      {/* Navbar */}
      <nav
        className="relative z-10 flex items-center justify-between px-5 sm:px-8 py-4 sm:py-5"
        style={{ maxWidth: 1280, margin: '0 auto' }}
      >
        <Logo />

        {/* Center links (desktop) */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href="#"
              className="text-sm font-medium transition-opacity hover:opacity-70"
              style={{ color: TEXT }}
            >
              {link}
            </a>
          ))}
        </div>

        {/* Right CTAs (desktop) */}
        <div className="hidden md:flex items-center gap-3">
          <button
            className="text-sm font-semibold px-5 py-2.5 rounded-full text-white transition-shadow hover:shadow-lg active:scale-95"
            style={{ background: ACCENT }}
          >
            Start For Free
          </button>
          <button
            className="text-sm font-semibold px-5 py-2.5 rounded-full active:scale-95"
            style={{ background: LOGIN_BG, color: TEXT }}
          >
            Sign In
          </button>
        </div>

        {/* Hamburger (mobile) */}
        <button
          className="md:hidden"
          style={{ color: TEXT }}
          onClick={() => setMenuOpen((o) => !o)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-40"
              style={{ background: 'rgba(25,40,55,0.35)', backdropFilter: 'blur(4px)', WebkitBackdropFilter: 'blur(4px)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setMenuOpen(false)}
            />

            {/* Sheet */}
            <motion.div
              className="fixed top-0 right-0 z-50 flex flex-col"
              style={{
                width: 'min(88vw, 360px)',
                height: '100dvh',
                background: '#CFC8C5',
                boxShadow: '-12px 0 48px rgba(25,40,55,0.18)',
              }}
              initial={{ x: '100%' }}
              animate={{ x: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
              exit={{ x: '100%', transition: { duration: 0.35, ease: [0.55, 0, 1, 0.45] } }}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-5">
                <Logo />
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-center rounded-full"
                  style={{ width: 40, height: 40, background: 'rgba(25,40,55,0.1)' }}
                  aria-label="Close menu"
                >
                  <X size={20} style={{ color: TEXT }} />
                </motion.button>
              </div>

              {/* Divider */}
              <div style={{ height: 1, background: 'rgba(25,40,55,0.12)', margin: '0 24px' }} />

              {/* Nav links */}
              <div className="flex flex-col gap-1 px-4 py-6">
                {NAV_LINKS.map((link, i) => (
                  <motion.a
                    key={link}
                    href="#"
                    onClick={() => setMenuOpen(false)}
                    className="rounded-xl px-4 py-3 font-medium transition-colors hover:bg-black/10"
                    style={{ fontSize: '1.1rem', color: TEXT }}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{
                      opacity: 1,
                      x: 0,
                      transition: { delay: 0.18 + i * 0.07, duration: 0.4 },
                    }}
                  >
                    {link}
                  </motion.a>
                ))}
              </div>

              {/* CTA buttons */}
              <div className="mt-auto flex flex-col gap-3 px-6 pb-8">
                <button
                  className="w-full py-3.5 rounded-full font-semibold text-white active:scale-95"
                  style={{ background: ACCENT, fontSize: '0.95rem' }}
                >
                  Start For Free
                </button>
                <button
                  className="w-full py-3.5 rounded-full font-semibold active:scale-95"
                  style={{ background: LOGIN_BG, color: TEXT, fontSize: '0.95rem' }}
                >
                  Sign In
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Hero content */}
      <div
        className="relative z-10"
        style={{
          maxWidth: 1280,
          margin: '0 auto',
          paddingTop: 'clamp(40px, 8vw, 72px)',
          paddingBottom: 48,
        }}
      >
        <div style={{ maxWidth: 660, margin: '0 auto' }} className="flex flex-col items-center px-5">
          {/* Heading */}
          <motion.h1
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.65rem, 5vw, 3rem)',
              lineHeight: 1.05,
              letterSpacing: '-0.01em',
              color: TEXT,
              textAlign: 'center',
            }}
          >
            <span style={{ whiteSpace: 'nowrap' }}>
              Lock
              <Zap size={24} style={inlineIcon} />
              Down Your
              <LockKeyhole size={24} style={inlineIcon} />
              Passwords
            </span>
            <br />
            with Ironclad Security
            <Fingerprint
              size={24}
              style={{
                display: 'inline',
                verticalAlign: 'middle',
                position: 'relative',
                top: -2,
                marginLeft: 6,
                color: '#192837',
              }}
            />
          </motion.h1>

          {/* Subtext */}
          <motion.p
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(0.9rem, 2.5vw, 1.1rem)',
              color: TEXT,
              opacity: 0.8,
              maxWidth: 560,
              lineHeight: 1.65,
              textAlign: 'center',
              marginTop: 20,
            }}
          >
            Zero stress, total control. Unbreakable storage, one-tap access, and
            pro-grade tools for your non-stop world.
          </motion.p>

          {/* CTA */}
          <motion.button
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            whileHover={{ scale: 1.04, filter: 'brightness(1.1)' }}
            whileTap={{ scale: 0.96 }}
            className="flex items-center justify-between text-white"
            style={{
              borderRadius: 50,
              background: ACCENT,
              fontSize: 'clamp(0.9rem, 2vw, 1rem)',
              padding: '17px 24px',
              minWidth: 210,
              gap: 32,
              boxShadow: '0 4px 24px rgba(115,66,226,0.28)',
              marginTop: 32,
              border: 'none',
              cursor: 'pointer',
              fontFamily: 'var(--font-body)',
              fontWeight: 600,
            }}
          >
            Get It Free
            <ArrowRightCircle size={20} />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
