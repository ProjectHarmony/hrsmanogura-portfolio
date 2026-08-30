import { useEffect } from 'react'
import { Hero } from '../sections/Hero'
import { About } from '../sections/About'
import { Skills } from '../sections/Skills'
import { Experience } from '../sections/Experience'
import { Projects } from '../sections/Projects'
import { Education } from '../sections/Education'
import { Contact } from '../sections/Contact'

export function Home() {
  // React Router doesn't auto-scroll to a URL hash on navigation the way a
  // full page load does, so when arriving at "/#projects" (e.g. from the
  // project case-study page) we do it ourselves.
  useEffect(() => {
    if (!window.location.hash) return
    const target = document.querySelector(window.location.hash)
    target?.scrollIntoView()
  }, [])

  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <Contact />
    </>
  )
}
