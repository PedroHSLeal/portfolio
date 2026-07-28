import type { PortfolioContent } from './content'

// TODO: replace with your real info
export const contentEn: PortfolioContent = {
  profile: {
    name: 'Pedro Leal',
    role: 'Fullstack Developer',
    tagline: 'I build web apps end to end — from database schemas to the last pixel.',
    bio: 'Curious and detail-oriented software developer, focused on efficient problem-solving and attention to detail throughout every stage of development. I have an analytical profile, an ease in learning new technologies, and a strong commitment to delivering well-structured, high-quality solutions.',
    location: 'Sao Paulo, Brazil',
  },
  timeline: [
    {
      company: 'Clearsale',
      role: 'Software Developer',
      start: '2021-05',
      end: '2025-07',
      summary: 'Worked',
      highlights: [
        'In this role, I started working on ClearSale’s international team to create interfaces for US and MX clients',
        'The technology stack was C# and Angular. After several interface interactions with these clients, we expanded the scope to serve global clients (Brazilian and international) and refactored the project to use C# and Vue on the frontend',
        'Worked on SAP and PowerBI platform integrations for global client projects, enabling customer access to the company’s data platforms',
        // 'Created some systems using Microsoft Azure for report creation to our clients',
      ],
      tech: ['TypeScript', 'Vue', 'Angular', 'Micro frontend', 'Docker', '.Net', 'SQL Server', 'Node.js'],
    },
    {
      company: 'FCamara',
      role: 'Junior Developer',
      start: '2019-12',
      end: '2021-05',
      summary: 'First professional role; Building systems and interfaces for Unimed Brasil',
      highlights: [],
      tech: ['Java', 'Sprint Boot', 'Vue', 'Docker'],
    },
  ],
  skillGroups: [
    {
      label: 'Frontend',
      kind: 'hard',
      skills: ['TypeScript', 'React', 'Angular', 'Vue', 'Vite', 'Tailwind CSS', 'Greensock', 'Accessibility', 'Design'],
    },
    {
      label: 'Backend',
      kind: 'hard',
      skills: ['Java', 'Spring Boot', '.NET', '.NET Core', 'Node.js', 'SQL', 'Docker',],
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
        'Cross-team collaboration',
        'Ownership',
      ],
    },
  ],
}
