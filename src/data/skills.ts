import type { SkillGroup } from './types'

// TODO: replace with your real skills
export const skillGroups: SkillGroup[] = [
  {
    label: 'Frontend',
    kind: 'hard',
    skills: ['TypeScript', 'React', 'Vite', 'Tailwind CSS', 'Accessibility'],
  },
  {
    label: 'Backend',
    kind: 'hard',
    skills: ['Node.js', 'REST APIs', 'PostgreSQL', 'Redis', 'Docker'],
  },
  {
    label: 'Practices',
    kind: 'hard',
    skills: ['Testing', 'CI/CD', 'Code review', 'Observability', 'Agile delivery'],
  },
  {
    label: 'Soft skills',
    kind: 'soft',
    skills: [
      'Clear written communication',
      'Pragmatic problem solving',
      'Mentoring juniors',
      'Cross-team collaboration',
      'Ownership',
    ],
  },
]
