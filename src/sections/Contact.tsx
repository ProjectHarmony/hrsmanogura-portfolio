import { site } from '../data/site'
import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { useInViewAnimation } from '../hooks/useInViewAnimation'

const links = [
  {
    label: 'Email',
    value: site.email,
    href: `mailto:${site.email}`,
    icon: (
      <>
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M22 6 12 13 2 6" />
      </>
    ),
  },
  {
    label: 'Phone',
    value: site.phone,
    href: `tel:${site.phone.replace(/[^+\d]/g, '')}`,
    icon: (
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .3 2 .7 2.9a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.3a2 2 0 0 1 2.1-.4c.9.4 1.9.6 2.9.7a2 2 0 0 1 1.7 2z" />
    ),
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/harmonrod',
    href: site.social.linkedin,
    external: true,
    icon: (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </>
    ),
  },
  {
    label: 'GitHub',
    value: 'github.com/ProjectHarmony',
    href: site.social.github,
    external: true,
    icon: (
      <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.4 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.4 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
    ),
  },
]

export function Contact() {
  const { ref, className } = useInViewAnimation<HTMLElement>()

  return (
    <section
      id="contact"
      ref={ref}
      aria-labelledby="contact-heading"
      className={`border-b border-(--color-border) py-20 ${className}`}
    >
      <Container>
        <SectionHeading eyebrow="Get in touch" title="Contact" id="contact-heading" />
        <p className="mb-8 max-w-xl text-(--color-text-muted)">
          Have a role or project in mind? Reach out through any of the channels below.
        </p>

        <ul className="grid max-w-xl gap-4 sm:grid-cols-2">
          {links.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                className="flex items-center gap-3 rounded-lg border border-(--color-border) bg-(--color-surface) p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-(--color-accent) hover:bg-(--color-surface-hover) hover:shadow-[0_12px_28px_-16px_color-mix(in_srgb,var(--color-accent)_55%,transparent)]"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="shrink-0 text-(--color-accent)"
                >
                  {link.icon}
                </svg>
                <span className="min-w-0">
                  <span className="block text-sm font-medium text-(--color-text)">{link.label}</span>
                  <span className="block truncate text-sm text-(--color-text-muted)">{link.value}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
