import type { PortfolioContent } from './content'

// TODO: substitua pelas suas informações reais
export const contentPt: PortfolioContent = {
  profile: {
    name: 'Pedro Leal',
    role: 'Desenvolvedor Fullstack',
    tagline: 'Eu construo aplicações web de ponta a ponta — do esquema do banco de dados ao último pixel.',
    bio: 'Desenvolvedor de software curioso e detalhista, com foco na resolução eficiente de problemas e atenção aos detalhes em cada etapa do desenvolvimento. Possuo perfil analítico, facilidade para aprender novas tecnologias e comprometimento em entregar soluções bem estruturadas e de qualidade.',
    location: 'São Paulo, Brasil',
  },
  timeline: [
    {
      company: 'Clearsale',
      role: 'Software Developer',
      start: '2021-05',
      end: '2025-07',
      summary: '',
      highlights: [
        'Nesse cargo comecei a atuar no time internacional da ClearSale para a criação de interfaces para os clientes US e MX',
        'A stack tecnológica era C# e Angular. Após algumas interações da interface com esses clientes, abrimos o escopo para atender a nível global (clientes BR e estrangeiros) e refatoramos o projeto para a stack tecnológica C# e Vue no frontend',
        'Atuei nas integrações das plataformas SAP e PowerBI nos projetos para os clientes a nível global, permitindo acesso as plataformas de dados da empresa para os nossos clientes',
      ],
      tech: ['TypeScript', 'Vue', 'Angular', 'Micro frontend', 'Docker', '.Net', 'SQL Server', 'Node.js'],
    },
    {
      company: 'FCamara',
      role: 'Junior Developer',
      start: '2019-12',
      end: '2021-05',
      summary: 'Nesse cargo prestei serviço a Unimed Brasil usando as tecnologias Java (Spring Boot) e Vue.js no frontend',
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
      skills: ['Testes', 'CI/CD', 'Revisão de código', 'Observabilidade', 'Entrega ágil'],
    },
    {
      label: 'Soft skills',
      kind: 'soft',
      skills: [
        'Comunicação clara',
        'Solução de problemas pragmática',
        'Colaboração entre equipes',
        'Senso de dono',
      ],
    },
  ],
}
