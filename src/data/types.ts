export interface ExperienceItem {
  company: string
  role: string
  location: string
  startDate: string
  endDate: string
  bullets: string[]
}

export interface EducationItem {
  school: string
  program: string
  location: string
  year: string
}

export interface SkillCategory {
  category: string
  skills: string[]
}

export interface ProjectItem {
  slug: string
  name: string
  shortDescription: string
  problem: string
  role: string
  solution: string
  features: string[]
  technologies: string[]
  considerations: string
  challenges: string
  learnings: string
  githubUrl?: string
  liveUrl?: string
  image: string
  imageAlt: string
}
