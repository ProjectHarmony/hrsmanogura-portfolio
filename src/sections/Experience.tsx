import { experience } from '../data/experience'
import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { useInViewAnimation } from '../hooks/useInViewAnimation'

export function Experience() {
  const { ref, className } = useInViewAnimation<HTMLElement>()

  return (
    <section
      id="experience"
      ref={ref}
      aria-labelledby="experience-heading"
      className={`border-b border-(--color-border) bg-(--color-surface)/30 py-20 ${className}`}
    >
      <Container>
        <SectionHeading eyebrow="Career" title="Experience" id="experience-heading" />
        <ol className="space-y-10">
          {experience.map((job) => (
            <li key={`${job.company}-${job.startDate}`} className="grid gap-2 sm:grid-cols-[200px_1fr]">
              <div className="text-sm text-(--color-text-muted)">
                <p className="font-mono">
                  {job.startDate} – {job.endDate}
                </p>
                <p>{job.location}</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-(--color-text)">{job.role}</h3>
                <p className="mb-3 text-(--color-accent)">{job.company}</p>
                <ul className="list-disc space-y-1.5 pl-5 text-(--color-text-muted)">
                  {job.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}
