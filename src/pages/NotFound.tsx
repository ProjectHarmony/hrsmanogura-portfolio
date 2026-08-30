import { Link } from 'react-router-dom'
import { Container } from '../components/Container'
import { Button } from '../components/Button'

export function NotFound() {
  return (
    <Container className="flex flex-col items-start gap-4 py-32">
      <p className="font-mono text-sm text-(--color-accent)">404</p>
      <h1 className="text-3xl font-semibold text-(--color-text)">Page not found</h1>
      <p className="text-(--color-text-muted)">
        The page you're looking for doesn't exist or may have moved.
      </p>
      <Link to="/">
        <Button>Back to home</Button>
      </Link>
    </Container>
  )
}
