import { useEffect, useState } from 'react'
import { profile } from '../data/profile'
import { useActiveSection } from '../hooks/useActiveSection'
import Container from './Container'

const links = [
  { id: 'work', label: 'Work' },
  { id: 'projects', label: 'Projects' },
  { id: 'capabilities', label: 'Capabilities' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

const sectionIds = links.map(({ id }) => id)

function Nav() {
  const active = useActiveSection(sectionIds)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close the mobile menu on Escape, or when the viewport grows into the desktop layout.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const desktop = window.matchMedia('(min-width: 768px)')
    const onResize = (e) => {
      if (e.matches) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onResize)
    return () => {
      document.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onResize)
    }
  }, [open])

  const elevated = scrolled || open

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
        elevated ? 'border-line bg-bg/85 backdrop-blur-md' : 'border-transparent bg-bg'
      }`}
    >
      <Container className="flex h-16 items-center justify-between gap-6">
        <a href="#top" className="font-serif text-lg tracking-tight text-text">
          {profile.name}
        </a>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {links.map(({ id, label }) => {
              const isActive = active === id
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={isActive ? 'location' : undefined}
                    className={`relative inline-flex h-10 items-center px-3 text-sm transition-colors after:absolute after:inset-x-3 after:bottom-1.5 after:h-px after:origin-left after:bg-accent after:transition-transform after:duration-200 ${
                      isActive
                        ? 'text-text after:scale-x-100'
                        : 'text-muted after:scale-x-0 hover:text-text'
                    }`}
                  >
                    {label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 items-center px-3 text-sm text-text transition-colors hover:text-accent"
          >
            Résumé
            <span aria-hidden="true">&nbsp;↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>

          <button
            type="button"
            className="-mr-2 inline-flex h-11 w-11 items-center justify-center text-text md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((o) => !o)}
          >
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            <svg className="h-5 w-5" viewBox="0 0 20 20" aria-hidden="true">
              {open ? (
                <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              ) : (
                <path d="M3 7h14M3 13h14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </Container>

      {open && (
        <nav id="mobile-nav" aria-label="Primary" className="border-t border-line md:hidden">
          <Container as="ul" className="flex flex-col py-2">
            {links.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={active === id ? 'location' : undefined}
                  onClick={() => setOpen(false)}
                  className={`flex h-12 items-center text-base transition-colors ${
                    active === id ? 'text-accent' : 'text-text'
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </Container>
        </nav>
      )}
    </header>
  )
}

export default Nav
