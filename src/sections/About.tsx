import { site } from '../data/site'
import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { useInViewAnimation } from '../hooks/useInViewAnimation'

export function About() {
  const { ref, className } = useInViewAnimation<HTMLElement>()

  return (
    <section
      id="about"
      ref={ref}
      aria-labelledby="about-heading"
      className={`border-b border-(--color-border) bg-(--color-surface)/30 py-20 ${className}`}
    >
      <Container>
        <SectionHeading eyebrow="About me" title="A developer who ships full features" id="about-heading" />
        <div className="max-w-2xl space-y-4 text-(--color-text-muted)">
          <p>
            I'm a software developer based in {site.location}. I started on the front end
            building responsive interfaces with React, and have since moved into full-stack
            work building enterprise applications with ASP.NET Core MVC, Entity Framework
            Core, and SQL Server.
          </p>
          <p>
            I care about the parts of a feature that don't show up in a screenshot: validated
            data, sensible access control, and a deploy that doesn't break the next migration.
            I like working close to both the UI and the database, because most real bugs live
            in the handoff between them.
          </p>
        </div>
      </Container>
    </section>
  )
}
