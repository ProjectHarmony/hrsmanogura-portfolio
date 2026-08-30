import { Outlet } from 'react-router-dom'
import { Nav } from '../components/Nav'
import { Footer } from '../sections/Footer'

export function RootLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* First focusable element: lets keyboard/screen-reader users skip
          straight past the nav to the page content. */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-md focus:bg-(--color-accent) focus:px-4 focus:py-2 focus:text-(--color-bg)"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
