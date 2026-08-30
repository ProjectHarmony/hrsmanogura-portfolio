// Tiny class-name joiner. Avoids pulling in `clsx`/`tailwind-merge` for a
// need this small — falsy values are dropped, everything else is joined.
export function cn(...values: Array<string | false | null | undefined>): string {
  return values.filter(Boolean).join(' ')
}
