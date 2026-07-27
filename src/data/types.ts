export interface Profile {
  name: string
  role: string
  tagline: string
  bio: string
  location: string
}

export interface TimelineEntry {
  company: string
  role: string
  /** "YYYY-MM" */
  start: string
  /** "YYYY-MM" or null for current position */
  end: string | null
  summary: string
  highlights: string[]
  tech: string[]
}

export interface SkillGroup {
  label: string
  kind: 'hard' | 'soft'
  skills: string[]
}

export interface ContactLink {
  label: string
  href: string
  kind: 'email' | 'github' | 'linkedin' | 'website' | 'other'
}

export interface Repo {
  name: string
  description: string | null
  url: string
  homepage: string | null
  language: string | null
  stars: number
  forks: number
  topics: string[]
  updatedAt: string
}

export interface ReposData {
  /** ISO timestamp of the last successful GitHub fetch, or null for placeholder data */
  fetchedAt: string | null
  repos: Repo[]
}
