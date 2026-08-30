import { education } from '../data/education'
import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { useInViewAnimation } from '../hooks/useInViewAnimation'

export function Education() {
  const { ref, className } = useInViewAnimation<HTMLElement>()

  return (
    <section
      id="education"
      ref={ref}
      aria-labelledby="education-heading"
      className={`border-b border-(--color-border) bg-(--color-surface)/30 py-20 ${className}`}
    >
      <Container>
        <SectionHeading eyebrow="Background" title="Education" id="education-heading" />
        <ul className="space-y-6">
          {education.map((item) => (
            <li key={item.school} className="grid gap-1 sm:grid-cols-[120px_1fr]">
              <p className="font-mono text-sm text-(--color-text-muted)">{item.year}</p>
              <div>
                <h3 className="font-semibold text-(--color-text)">{item.school}</h3>
                <p className="text-(--color-text-muted)">{item.program}</p>
                <p className="text-sm text-(--color-text-muted)">{item.location}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
