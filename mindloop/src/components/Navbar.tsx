import { InstagramIcon, LinkedinIcon, XIcon } from './icons'
import { Logo } from './Logo'

const navLinks = ['Home', 'How It Works', 'Philosophy', 'Use Cases']

const socials = [
  { icon: InstagramIcon, label: 'Instagram' },
  { icon: LinkedinIcon, label: 'LinkedIn' },
  { icon: XIcon, label: 'Twitter' },
]

export function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4 md:px-28">
      <div className="flex items-center gap-2.5">
        <Logo />
        <span className="text-lg font-bold text-foreground">Mindloop</span>
      </div>

      <div className="hidden items-center gap-3 text-sm text-muted-foreground md:flex">
        {navLinks.map((link, i) => (
          <span key={link} className="flex items-center gap-3">
            <a href="#" className="transition-colors hover:text-foreground">
              {link}
            </a>
            {i < navLinks.length - 1 && <span aria-hidden="true">&bull;</span>}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-3">
        {socials.map(({ icon: Icon, label }) => (
          <a
            key={label}
            href="#"
            aria-label={label}
            className="liquid-glass flex h-10 w-10 items-center justify-center rounded-full text-foreground transition-opacity hover:opacity-80"
          >
            <Icon className="h-4 w-4" />
          </a>
        ))}
      </div>
    </nav>
  )
}
