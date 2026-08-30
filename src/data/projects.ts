import type { ProjectItem } from './types'
import scdgTeamWebsiteImg from '../assets/projects/scdg-team-website.jpg'
import weddingRsvpImg from '../assets/projects/wedding-rsvp.jpg'
import arcMobilePtImg from '../assets/projects/arc-mobile-pt.jpg'

export const projects: ProjectItem[] = [
  {
    slug: 'scdg-team-website',
    name: 'SCDG Team Website',
    shortDescription:
      'A responsive front end built from Figma designs, consuming a REST API to render dynamic content for end users.',
    problem:
      'The client needed a pixel-accurate, responsive interface that stayed in sync with a backend API without a heavy client-side framework footprint.',
    role: 'Front-End Developer — implemented UI from design mockups and integrated it with backend services.',
    solution:
      'Translated Figma mockups into responsive components, using Git-based workflows to aollaborate with the rest of the team and REST API calls to hydrate the UI with live data.',
    features: [
      'Fully responsive layout from mobile to desktop',
      'Reusable UI components shared across pages',
      'Dynamic content fetched from REST APIs',
      'Cross-browser tested interactions',
    ],
    technologies: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Git'],
    considerations:
      'Layouts were built mobile-first and tested across breakpoints to avoid the common trap of just scaling a desktop design down.',
    challenges:
      'Matching design specs exactly while keeping markup semantic took extra iteration with the design team.',
    learnings:
      'Learned how much smoother integration goes when component boundaries are agreed on with the backend team before implementation starts.',
    liveUrl: 'https://scdg.pro',
    image: scdgTeamWebsiteImg,
    imageAlt: 'Screenshot of the SCDG Bladers team website homepage',
  },
  {
    slug: 'ann-tonio-wedding-rsvp',
    name: 'Ann & Tonio Wedding RSVP',
    shortDescription:
      'A wedding invitation and RSVP microsite with a live countdown, event details, entourage, photo gallery, and guest lookup — built with plain Vite.',
    problem:
      'The couple needed a single elegant page to share their wedding details and let invited guests confirm attendance, without the overhead of a CMS or backend for what is fundamentally a one-page site.',
    role: 'Built solo, end to end — design, content structure, and implementation.',
    solution:
      'Built as a static site with plain Vite (no framework), keeping the bundle small and the build simple for a page that only needs to ship once and stay up until the wedding date.',
    features: [
      'Live countdown to the ceremony',
      'Event timeline (ceremony, reception, entourage) and venue details with map links',
      'Full entourage and sponsor listing',
      'Photo gallery',
      'Guest RSVP lookup by name or invitation code',
    ],
    technologies: ['Vite', 'JavaScript', 'HTML5', 'CSS3'],
    considerations:
      'Kept the page framework-free since the content is static and the interactive pieces (countdown, RSVP lookup) are small enough not to justify a UI library.',
    challenges:
      'Guest RSVP lookup needed to feel private — results only surface for a name or code that matches exactly, rather than exposing a browsable guest list.',
    learnings:
      'A good static-site build (Vite, no framework) is often the fastest way to ship a small, content-heavy page that will only be visited for a few months.',
    liveUrl: 'https://ann-tonio-wedding-rsvp.netlify.app/',
    image: weddingRsvpImg,
    imageAlt: 'Screenshot of the Ann & Tonio wedding RSVP site',
  },
  {
    slug: 'arc-mobile-pt',
    name: 'Arc Mobile PT',
    shortDescription:
      'A marketing site for a mobile physical therapy clinic, built on WordPress with service pages, staff profiles, and a contact form.',
    problem:
      'The clinic needed a professional web presence covering their services, therapist team, insurance affiliations, and a way for prospective patients to reach out — managed by non-technical staff after launch.',
    role: 'Built the site on WordPress, including layout, content structure, and the contact form.',
    solution:
      'Used WordPress with a page-builder workflow so the client can update service descriptions, staff bios, and hours themselves without touching code.',
    features: [
      'Service pages (Orthopedics, Cardiac Surgery, and more)',
      'Staff/therapist profile listings',
      'Insurance affiliation section',
      'Contact form with inquiry-type routing',
      'Clinic hours and location details',
    ],
    technologies: ['WordPress'],
    considerations:
      'Structured content into reusable blocks so the client could add or update therapists and services without needing a developer.',
    challenges:
      'Balancing page-builder flexibility for the client against keeping the site fast and consistent in style.',
    learnings:
      'For a client who will maintain the site themselves post-launch, ease of editing is as much a requirement as the initial design.',
    liveUrl: 'https://arcmobilept.com',
    image: arcMobilePtImg,
    imageAlt: 'Screenshot of the Arc Mobile PT clinic website',
  },
]
