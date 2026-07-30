import { useState, type CSSProperties, type ReactNode } from 'react'
import { ChevronUp } from 'lucide-react'

function lineStyle(size: number, delay: number): CSSProperties {
  return { '--size': `${size}px`, animationDelay: `${delay}s` } as CSSProperties
}

const NAV_LINKS = ['Projects', 'Plans', 'Team', 'FAQs', 'Get in Touch']

const TICKER_ITEMS = [
  'Brand Identity',
  'App Development',
  'Visual Design',
  'Creative Video',
  'Iconography',
]

const COMPANIES: { name: string; fontFamily: string; fontWeight: number }[] = [
  { name: 'Airbnb', fontFamily: "'Cedarville Cursive', cursive", fontWeight: 700 },
  { name: 'Shopify', fontFamily: 'system-ui, sans-serif', fontWeight: 800 },
  { name: 'Notion', fontFamily: 'Georgia, serif', fontWeight: 500 },
  { name: 'Linear', fontFamily: "'Inter', sans-serif", fontWeight: 600 },
  { name: 'Webflow', fontFamily: "'Inter', sans-serif", fontWeight: 700 },
  { name: 'Figma', fontFamily: 'system-ui, sans-serif', fontWeight: 600 },
  { name: 'Slack', fontFamily: 'Georgia, serif', fontWeight: 700 },
  { name: 'Stripe', fontFamily: 'system-ui, sans-serif', fontWeight: 800 },
  { name: 'Vercel', fontFamily: "'Inter', sans-serif", fontWeight: 600 },
  { name: 'Framer', fontFamily: "'Source Serif 4', serif", fontWeight: 600 },
]

const CURVE_LINES = Array.from({ length: 20 }, (_, i) => ({
  size: 60 + i * 10,
  delay: i * 0.25,
}))

const AVATAR_URL = 'https://framerusercontent.com/images/hfneFL6CHBi5BnNvCeOaqU9HqE4.png'

function CurveLines() {
  return (
    <>
      <div className="curve-lines curve-lines-left" aria-hidden="true">
        {CURVE_LINES.map((line, i) => (
          <div
            key={`left-${i}`}
            className="curve-line curve-line-left"
            style={lineStyle(line.size, line.delay)}
          />
        ))}
      </div>
      <div className="curve-lines curve-lines-right" aria-hidden="true">
        {CURVE_LINES.map((line, i) => (
          <div
            key={`right-${i}`}
            className="curve-line curve-line-right"
            style={lineStyle(line.size, line.delay)}
          />
        ))}
      </div>
      <div className="curve-lines curve-lines-top" aria-hidden="true">
        {CURVE_LINES.map((line, i) => (
          <div
            key={`top-${i}`}
            className="curve-line curve-line-top"
            style={lineStyle(line.size, line.delay)}
          />
        ))}
      </div>
    </>
  )
}

function Marquee({
  items,
  duplicates,
  className,
  itemClassName,
  renderItem,
}: {
  items: string[]
  duplicates: number
  className?: string
  itemClassName?: string
  renderItem?: (item: string, key: string) => ReactNode
}) {
  const row = Array.from({ length: duplicates }, () => items).flat()
  return (
    <div className={`marquee-mask ${className ?? ''}`}>
      <div className="marquee-track">
        {row.map((item, i) => (
          <div key={`${item}-${i}`} className={itemClassName}>
            {renderItem ? renderItem(item, `${item}-${i}`) : item}
          </div>
        ))}
      </div>
    </div>
  )
}

function App() {
  const [drawerOpen, setDrawerOpen] = useState(false)

  return (
    <div className="alwayzz">
      <nav className="navbar">
        <div className="navbar-inner">
          <div className="logo">
            Alwayzz<sup className="reg-mark">&reg;</sup>
          </div>
          <button
            type="button"
            className="menu-btn"
            onClick={() => setDrawerOpen(true)}
          >
            Menu
            <ChevronUp size={16} />
          </button>
        </div>
      </nav>

      <div className={`drawer ${drawerOpen ? 'drawer-open' : ''}`}>
        <button
          type="button"
          className="drawer-close"
          onClick={() => setDrawerOpen(false)}
          aria-label="Close menu"
        >
          <ChevronUp size={16} style={{ transform: 'rotate(180deg)' }} />
        </button>
        <div className="drawer-inner">
          <div className="drawer-links">
            {NAV_LINKS.map((link) => (
              <a key={link} href="#" className="drawer-link" onClick={() => setDrawerOpen(false)}>
                {link}
              </a>
            ))}
          </div>
          <div className="drawer-footer">&copy; {new Date().getFullYear()} Alwayzz. All rights reserved.</div>
        </div>
      </div>

      <section className="hero">
        <CurveLines />

        <div className="hero-content">
          <Marquee
            items={TICKER_ITEMS}
            duplicates={4}
            className="ticker"
            itemClassName="ticker-item"
          />

          <h1 className="hero-title">
            Premium creative <span className="hero-title-serif">alwayzz</span>
            <sup className="reg-mark reg-mark-title">&reg;</sup> on demand.
          </h1>

          <p className="hero-subtitle">
            A flexible design partnership for founders, brands, and agencies who want top craft
            delivered on their timeline.
          </p>

          <div className="cta-row">
            <button type="button" className="btn-primary">
              View Plans
            </button>
            <button type="button" className="btn-book">
              <img src={AVATAR_URL} alt="" className="btn-book-avatar" />
              <span className="btn-book-text">
                <span className="btn-book-primary">Chat for 15 minutes</span>
                <span className="btn-book-secondary">
                  <span className="btn-book-dot" />
                  Pick a slot
                </span>
              </span>
            </button>
          </div>
        </div>

        <div className="hero-blur" aria-hidden="true" />
      </section>

      <section className="trusted">
        <div className="trusted-inner">
          <div className="trusted-label">Partnered with top-tier companies globally</div>
          <Marquee
            items={COMPANIES.map((c) => c.name)}
            duplicates={2}
            className="trusted-marquee"
            renderItem={(name) => {
              const company = COMPANIES.find((c) => c.name === name)!
              return (
                <span
                  className="trusted-logo"
                  style={{
                    fontFamily: company.fontFamily,
                    fontWeight: company.fontWeight,
                  }}
                >
                  {company.name}
                </span>
              )
            }}
          />
        </div>
      </section>
    </div>
  )
}

export default App
