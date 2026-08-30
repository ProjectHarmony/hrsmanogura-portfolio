import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { RootLayout } from './layouts/RootLayout'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'
import { ErrorBoundary } from './components/ErrorBoundary'

// The project case-study page is only visited by someone clicking through
// from a project card, so it doesn't need to be in the initial bundle. This
// keeps the first-load JS limited to what the landing page actually needs.
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'))

function PageFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center" role="status">
      <p className="text-(--color-text-muted)">Loading…</p>
    </div>
  )
}

function LoadFailedFallback() {
  return (
    <div className="flex min-h-[50vh] flex-col items-center justify-center gap-2 text-center">
      <p className="text-(--color-text)">This page couldn't be loaded.</p>
      <p className="text-sm text-(--color-text-muted)">
        Please check your connection and refresh the page.
      </p>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<RootLayout />}>
          <Route index element={<Home />} />
          <Route
            path="projects/:slug"
            element={
              <ErrorBoundary fallback={<LoadFailedFallback />}>
                <Suspense fallback={<PageFallback />}>
                  <ProjectDetail />
                </Suspense>
              </ErrorBoundary>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
