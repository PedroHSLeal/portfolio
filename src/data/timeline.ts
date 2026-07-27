import type { TimelineEntry } from './types'

// TODO: replace with your real work history (most recent first)
export const timeline: TimelineEntry[] = [
  {
    company: 'Current Company',
    role: 'Fullstack Developer',
    start: '2024-03',
    end: null,
    summary: 'Building and maintaining customer-facing web applications.',
    highlights: [
      'Shipped a self-serve onboarding flow that lifted activation',
      'Led migration of legacy REST endpoints to a typed API layer',
    ],
    tech: ['TypeScript', 'React', 'Node.js', 'PostgreSQL'],
  },
  {
    company: 'Previous Company',
    role: 'Software Developer',
    start: '2022-06',
    end: '2024-02',
    summary: 'Worked across the stack on a B2B SaaS product.',
    highlights: [
      'Built a reporting dashboard used by the majority of paying accounts',
      'Cut page load times by optimizing queries and bundle size',
    ],
    tech: ['TypeScript', 'Vue', 'Express', 'MongoDB'],
  },
  {
    company: 'First Company',
    role: 'Junior Developer',
    start: '2021-01',
    end: '2022-05',
    summary: 'First professional role; frontend-heavy with growing backend ownership.',
    highlights: [
      'Delivered client features in React and maintained internal tooling',
      'Wrote first production API endpoints and integration tests',
    ],
    tech: ['JavaScript', 'React', 'Node.js'],
  },
]
