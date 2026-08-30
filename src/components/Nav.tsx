import { useState } from 'react'
import { Link } from 'react-router-dom'
import { site } from '../data/site'
import { Container } from './Container'

const links = [
  { href: '/#about', label: 'About' },
  { href: '/#skills', label: 'Skills' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#projects', label: 'Projects' },
  { href: '/#education', label: 'Education' },
  { href: '/#contact', label: 'Contact' },
]

export function Nav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-(--color-border) bg-(--color-bg)/90 shadow-[0_1px_0_0_color-mix(in_srgb,var(--color-accent)_15%,transparent)] backdrop-blur-sm">
      <Container className="flex h-16 items-center justify-between">
        <Link
          to="/"
          className="font-mono text-sm font-semibold text-(--color-text)"
          onClick={() => setIsMenuOpen(false)}
        >
          {site.name}
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-(--color-text-muted) transition-colors hover:text-(--color-text)"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-md text-(--color-text) md:hidden"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span className="sr-only">{isMenuOpen ? 'Close menu' : 'Open menu'}</span>
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            {isMenuOpen ? (
              <path d="M6 6l12 12M18 6l-12 12" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </Container>

      {isMenuOpen && (
        <nav id="mobile-nav" aria-label="Primary" className="border-t border-(--color-border) md:hidden">
          <ul className="flex flex-col p-2">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block rounded-md px-4 py-3 text-base text-(--color-text) hover:bg-(--color-surface-hover)"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
