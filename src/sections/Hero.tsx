import { site } from '../data/site'
import { LinkButton } from '../components/Button'
import { Container } from '../components/Container'

export function Hero() {
  return (
    <section id="hero" aria-label="Introduction" className="border-b border-(--color-border)">
      <Container className="flex flex-col items-start gap-6 py-24 sm:py-32">
        <p className="font-mono text-sm text-(--color-accent)">Hi, I'm</p>
        <h1 className="text-4xl font-bold tracking-tight text-(--color-text) sm:text-6xl">
          {site.name}
        </h1>
        <p className="max-w-xl text-lg text-(--color-text-muted)">
          {site.tagline} I work across the stack — React and ASP.NET Core MVC — turning
          designs and business requirements into applications that hold up in production.
        </p>
        <div className="flex flex-wrap gap-4">
          <LinkButton href="#projects" variant="primary">
            View projects
          </LinkButton>
          <LinkButton href="#contact" variant="secondary">
            Get in touch
          </LinkButton>
        </div>
      </Container>
    </section>
  )
}
