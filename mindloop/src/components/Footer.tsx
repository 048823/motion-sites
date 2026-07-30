const links = ['Privacy', 'Terms', 'Contact']

export function Footer() {
  return (
    <footer className="flex flex-col items-center gap-4 px-8 py-12 text-sm text-muted-foreground md:flex-row md:justify-between md:px-28">
      <span>&copy; 2026 Mindloop. All rights reserved.</span>
      <div className="flex items-center gap-6">
        {links.map((link) => (
          <a key={link} href="#" className="transition-colors hover:text-foreground">
            {link}
          </a>
        ))}
      </div>
    </footer>
  )
}
