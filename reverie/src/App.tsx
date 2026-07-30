import { useEffect, useRef, useState } from 'react';
import {
  PORTAL_BG,
  CURTAIN_LEFT,
  CURTAIN_RIGHT,
  WORLD_BG,
  CARD_IMAGES,
  MAG,
  easeInOut,
  lerp,
  clamp,
  useIsMobile,
} from './helpers';

const StarLogo = ({ size = 28 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" aria-label="Reverie">
    <path
      d="M14 2l2.09 6.42H23l-5.45 3.96L19.64 19 14 15.05 8.36 19l2.09-6.62L5 8.42h6.91L14 2z"
      fill="#ffffff"
    />
  </svg>
);

const PlayIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#1a1008" aria-hidden="true">
    <path d="M8 5v14l11-7z" />
  </svg>
);

const Chevron = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M6 9l6 6 6-6" stroke="rgba(255,255,255,0.6)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const linkStyle: React.CSSProperties = {
  textTransform: 'uppercase',
  fontSize: 12,
  letterSpacing: '0.12em',
  color: 'rgba(255,255,255,0.9)',
  textDecoration: 'none',
  fontFamily: "'Imprima', sans-serif",
};

const bottomLabel: React.CSSProperties = {
  position: 'absolute',
  left: 0,
  right: 0,
  bottom: 0,
  padding: '14px 12px 12px',
  backdropFilter: 'blur(6px)',
  WebkitBackdropFilter: 'blur(6px)',
  background:
    'linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.18) 60%, transparent 100%)',
  display: 'flex',
  alignItems: 'center',
  gap: 8,
};

export default function App() {
  const isMobile = useIsMobile();

  // layer refs
  const worldRef = useRef<HTMLDivElement>(null);
  const portalRef = useRef<HTMLDivElement>(null);
  const curtainLRef = useRef<HTMLImageElement>(null);
  const curtainRRef = useRef<HTMLImageElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  // entrance state
  const [curtainsOpen, setCurtainsOpen] = useState(false);
  const [uiVisible, setUiVisible] = useState(false);
  const [entryTransitions, setEntryTransitions] = useState(true);

  // smooth mouse target/current
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);

  // entrance timeline
  useEffect(() => {
    const t1 = window.setTimeout(() => setCurtainsOpen(true), 100);
    const t2 = window.setTimeout(() => setUiVisible(true), 600);
    const t3 = window.setTimeout(() => setEntryTransitions(false), 2200);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, []);

  // mouse tracking → normalized [-1, 1]
  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      target.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  // main render loop — scroll + parallax applied every frame
  useEffect(() => {
    const tick = () => {
      rafRef.current = requestAnimationFrame(tick);

      // smooth mouse lerp
      current.current.x = lerp(current.current.x, target.current.x, 0.07);
      current.current.y = lerp(current.current.y, target.current.y, 0.07);
      const rx = current.current.x;
      const ry = current.current.y;

      // scroll progress 0..1 over the 480vh page
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const scrollProgress = scrollable > 0 ? clamp(window.scrollY / scrollable, 0, 1) : 0;
      const eased = easeInOut(scrollProgress);

      // 1. World layer
      if (worldRef.current) {
        const scale = lerp(1, 1.18, scrollProgress);
        worldRef.current.style.transform = `scale(${scale}) translate3d(${rx * MAG.world}px, ${ry * MAG.world}px, 0)`;
      }

      // 2. Portal frame
      if (portalRef.current) {
        const scale = lerp(1, 7.5, scrollProgress);
        const opacity = clamp(1 - (scrollProgress - 0.65) / 0.2, 0, 1);
        portalRef.current.style.transform = `scale(${scale}) translate3d(${rx * MAG.portal}px, ${ry * MAG.portal}px, 0)`;
        portalRef.current.style.opacity = String(opacity);
      }

      // 3 & 4. Curtains
      const openOffset = curtainsOpen ? 62 : 0;
      const scrollShift = eased * (150 - 62); // beyond opening, up to 150%
      const totalShift = curtainsOpen ? openOffset + scrollShift : 0;
      const curtainScrollScale = lerp(1, 1.3, scrollProgress);

      if (curtainLRef.current) {
        curtainLRef.current.style.transform = `translateX(calc(-${totalShift}% + ${rx * MAG.curtainL}px)) translateY(${ry * MAG.curtainL * 0.3}px) scale(${curtainScrollScale}) translateZ(0)`;
      }
      if (curtainRRef.current) {
        curtainRRef.current.style.transform = `translateX(calc(${totalShift}% + ${rx * MAG.curtainR}px)) translateY(${ry * MAG.curtainR * 0.3}px) scale(${curtainScrollScale}) translateZ(0)`;
      }

      // Scene opacities
      if (heroRef.current) {
        heroRef.current.style.opacity = String(clamp(1 - scrollProgress / 0.22, 0, 1));
      }
      if (ctaRef.current) {
        const o = clamp((scrollProgress - 0.68) / 0.16, 0, 1);
        ctaRef.current.style.opacity = String(o);
        ctaRef.current.style.pointerEvents = o > 0.5 ? 'auto' : 'none';
      }
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [curtainsOpen]);

  const entryTrans = entryTransitions ? 'transform 1.6s cubic-bezier(0.22,1,0.36,1), opacity 0.9s ease' : 'none';

  /* ---------- Card renderer ---------- */
  const renderCard = (img: string, kind: 'reel' | 'patrons', size = 158) => (
    <div
      style={{
        position: 'relative',
        width: isMobile ? 220 : size,
        height: isMobile ? 220 : size,
        borderRadius: 28,
        overflow: 'hidden',
        flexShrink: 0,
        backgroundImage: `url(${img})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div style={bottomLabel}>
        {kind === 'reel' ? (
          <>
            <span
              style={{
                width: 30,
                height: 30,
                borderRadius: '50%',
                background: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <PlayIcon size={14} />
            </span>
            <span style={{ color: '#fff', fontSize: 13, fontFamily: "'Imprima', sans-serif" }}>
              View Reel
            </span>
          </>
        ) : (
          <span
            style={{
              color: '#fff',
              fontFamily: "'Viaoda Libre', serif",
              fontSize: 22,
              lineHeight: 1.1,
            }}
          >
            32 World Patrons
          </span>
        )}
      </div>
    </div>
  );

  return (
    <div style={{ height: '480vh', position: 'relative', background: '#0a0608' }}>
      {/* Sticky stage */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          overflow: 'hidden',
          perspective: 1200,
        }}
      >
        {/* World layer */}
        <div
          ref={worldRef}
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url(${WORLD_BG})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            willChange: 'transform',
            zIndex: 1,
          }}
        />

        {/* Portal frame */}
        <div
          ref={portalRef}
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url(${PORTAL_BG})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            transformOrigin: '52% 38%',
            willChange: 'transform, opacity',
            zIndex: 2,
            pointerEvents: 'none',
          }}
        />

        {/* Curtains */}
        <img
          ref={curtainLRef}
          src={CURTAIN_LEFT}
          alt=""
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            height: '100%',
            width: 'auto',
            maxWidth: 'none',
            transformOrigin: 'left center',
            transition: entryTrans,
            willChange: 'transform',
            zIndex: 30,
            pointerEvents: 'none',
          }}
        />
        <img
          ref={curtainRRef}
          src={CURTAIN_RIGHT}
          alt=""
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            height: '100%',
            width: 'auto',
            maxWidth: 'none',
            transformOrigin: 'right center',
            transition: entryTrans,
            willChange: 'transform',
            zIndex: 30,
            pointerEvents: 'none',
          }}
        />

        {/* Navigation */}
        <nav
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            zIndex: 50,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: isMobile ? '18px 20px' : '22px 48px',
            opacity: uiVisible ? 1 : 0,
            transition: entryTrans,
          }}
        >
          {isMobile ? (
            <>
              <a href="#" style={linkStyle}>Explore</a>
              <StarLogo />
              <a href="#" style={linkStyle}>Connect</a>
            </>
          ) : (
            <>
              <div style={{ display: 'flex', gap: 28 }}>
                <a href="#" style={linkStyle}>Worlds</a>
                <a href="#" style={linkStyle}>Atelier</a>
                <a href="#" style={linkStyle}>Immersions</a>
              </div>
              <StarLogo />
              <div style={{ display: 'flex', gap: 28 }}>
                <a href="#" style={linkStyle}>Craft</a>
                <a href="#" style={linkStyle}>Codex</a>
                <a href="#" style={linkStyle}>Connect</a>
              </div>
            </>
          )}
        </nav>

        {/* Scene 1: Hero */}
        <div
          ref={heroRef}
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 40,
            transform: uiVisible ? 'translateY(0)' : 'translateY(20px)',
            transition: entryTransitions
              ? 'opacity 0.9s ease 0.3s, transform 0.9s ease 0.3s'
              : 'none',
            pointerEvents: 'none',
          }}
        >
          <HeroContent isMobile={isMobile} renderCard={renderCard} />
        </div>

        {/* Scene 2: CTA */}
        <div
          ref={ctaRef}
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 46,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: 0,
            textAlign: 'center',
            padding: '0 20px',
          }}
        >
          <h2
            style={{
              fontFamily: "'Viaoda Libre', serif",
              fontSize: 'clamp(38px, 7vw, 78px)',
              color: '#ffffff',
              letterSpacing: '0.03em',
              lineHeight: 1.05,
              textShadow: '0 2px 20px rgba(0,0,0,0.4)',
              margin: 0,
            }}
          >
            FORGE BEYOND THE REAL
          </h2>
          <p
            style={{
              fontFamily: "'Imprima', sans-serif",
              fontSize: isMobile ? 14 : 20,
              maxWidth: isMobile ? 260 : 480,
              lineHeight: 1.6,
              color: 'rgba(255,255,255,0.82)',
              marginTop: 20,
            }}
          >
            Singular voyages to astonishing destinations, shaped for those who
            seek beauty beyond the ordinary and the known.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------- Hero content (responsive) ---------- */
function HeroContent({
  isMobile,
  renderCard,
}: {
  isMobile: boolean;
  renderCard: (img: string, kind: 'reel' | 'patrons', size?: number) => React.ReactNode;
}) {
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1100px)').matches : false
  );
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1100px)');
    const onChange = () => setIsDesktop(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const title = (color: string) => (
    <h1
      style={{
        fontFamily: "'Viaoda Libre', serif",
        fontSize: isDesktop ? 'clamp(44px, 5vw, 84px)' : 'clamp(38px, 9vw, 64px)',
        color,
        margin: 0,
        lineHeight: 1.04,
        letterSpacing: '0.02em',
      }}
    >
      FALL › INTO REVERIE
    </h1>
  );

  const paragraph = (color: string, maxWidth: number) => (
    <p
      style={{
        fontFamily: "'Imprima', sans-serif",
        color,
        maxWidth,
        lineHeight: 1.6,
        fontSize: 15,
        marginTop: 16,
      }}
    >
      A house of immersive worlds and singular voyages, crafted for those who
      chase the beautiful and the unreal.
    </p>
  );

  const dots = (centered: boolean) => (
    <div
      style={{
        position: 'absolute',
        bottom: isMobile ? 24 : 60,
        left: centered ? '50%' : 60,
        transform: centered ? 'translateX(-50%)' : 'none',
        display: 'flex',
        gap: 7,
      }}
    >
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          style={{
            display: 'block',
            height: 5,
            width: i === 0 ? 28 : 14,
            borderRadius: 3,
            background: i === 0 ? '#fff' : 'rgba(255,255,255,0.4)',
          }}
        />
      ))}
    </div>
  );

  // ----- Desktop (>=1100): split screen, white text -----
  if (isDesktop) {
    return (
      <>
        <div style={{ position: 'absolute', top: '46%', left: 60, transform: 'translateY(-50%)', maxWidth: 440 }}>
          {title('#ffffff')}
          {paragraph('rgba(255,255,255,0.85)', 440)}
        </div>
        <div style={{ position: 'absolute', top: '50%', right: 40, transform: 'translateY(-50%)', display: 'flex', gap: 14 }}>
          {renderCard(CARD_IMAGES[0], 'reel')}
          {renderCard(CARD_IMAGES[1], 'patrons')}
          {renderCard(CARD_IMAGES[2], 'reel')}
        </div>
        {dots(false)}
        <DescendCue />
      </>
    );
  }

  // ----- Mobile (<768): single card, centered, dark brown text -----
  if (isMobile) {
    return (
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '0 24px',
          gap: 16,
        }}
      >
        {title('#3b1a0a')}
        {paragraph('#3b1a0a', 280)}
        {renderCard(CARD_IMAGES[0], 'reel')}
        {dots(true)}
      </div>
    );
  }

  // ----- Tablet (768–1099): centered column, 3 cards in a row, dark brown -----
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '0 24px',
        gap: 22,
      }}
    >
      {title('#3b1a0a')}
      {paragraph('#3b1a0a', 400)}
      <div style={{ display: 'flex', gap: 14 }}>
        {renderCard(CARD_IMAGES[0], 'reel', 150)}
        {renderCard(CARD_IMAGES[1], 'patrons', 150)}
        {renderCard(CARD_IMAGES[2], 'reel', 150)}
      </div>
      {dots(true)}
    </div>
  );
}

function DescendCue() {
  return (
    <div
      style={{
        position: 'absolute',
        bottom: 36,
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 10,
      }}
    >
      <span
        style={{
          textTransform: 'uppercase',
          fontSize: 10,
          letterSpacing: '0.22em',
          color: 'rgba(255,255,255,0.6)',
          fontFamily: "'Imprima', sans-serif",
        }}
      >
        Descend
      </span>
      <span
        style={{
          width: 34,
          height: 34,
          borderRadius: '50%',
          border: '1px solid rgba(255,255,255,0.4)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          animation: 'bobUp 1.8s ease-in-out infinite',
        }}
      >
        <Chevron />
      </span>
    </div>
  );
}
