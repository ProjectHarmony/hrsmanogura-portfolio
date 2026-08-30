import { skills } from '../data/skills'
import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { useInViewAnimation } from '../hooks/useInViewAnimation'

export function Skills() {
  const { ref, className } = useInViewAnimation<HTMLElement>()

  return (
    <section
      id="skills"
      ref={ref}
      aria-labelledby="skills-heading"
      className={`border-b border-(--color-border) py-20 ${className}`}
    >
      <Container>
        <SectionHeading eyebrow="Tech stack" title="Skills" id="skills-heading" />
        <div className="grid gap-8 sm:grid-cols-2">
          {skills.map((group) => (
            <div key={group.category}>
              <h3 className="mb-3 font-mono text-sm text-(--color-text-muted)">
                {group.category}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md border border-(--color-border) bg-(--color-surface) px-3 py-1.5 text-sm text-(--color-text) transition-colors hover:border-(--color-accent)/50 hover:text-(--color-accent)"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
