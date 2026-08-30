import { site } from '../data/site'
import { Container } from '../components/Container'

export function Footer() {
  return (
    <footer className="py-10">
      <Container className="flex flex-col items-center gap-4 text-sm text-(--color-text-muted) sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <nav aria-label="Social links">
          <ul className="flex gap-6">
            <li>
              <a href={site.social.github} target="_blank" rel="noreferrer" className="hover:text-(--color-text)">
                GitHub
              </a>
            </li>
            <li>
              <a href={site.social.linkedin} target="_blank" rel="noreferrer" className="hover:text-(--color-text)">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-(--color-text)">
                Email
              </a>
            </li>
            <li>
              <a href={`tel:${site.phone.replace(/[^+\d]/g, '')}`} className="hover:text-(--color-text)">
                Phone
              </a>
            </li>
          </ul>
        </nav>
      </Container>
    </footer>
  )
}
