export function SectionHeading({
  eyebrow,
  title,
  id,
}: {
  eyebrow: string
  title: string
  id?: string
}) {
  return (
    <div className="mb-10">
      <p className="mb-2 flex items-center gap-2 font-mono text-sm text-(--color-accent)">
        <span
          aria-hidden="true"
          className="h-px w-6 bg-(--color-accent) shadow-[0_0_8px_var(--color-accent)]"
        />
        {eyebrow}
      </p>
      <h2 id={id} className="text-3xl font-semibold tracking-tight text-(--color-text) sm:text-4xl">
        {title}
      </h2>
    </div>
  )
}
