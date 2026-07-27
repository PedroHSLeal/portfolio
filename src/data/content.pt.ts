import type { PortfolioContent } from './content'

// TODO: substitua pelas suas informações reais
export const contentPt: PortfolioContent = {
  profile: {
    name: 'Seu Nome',
    role: 'Desenvolvedor Fullstack',
    tagline: 'Eu construo aplicações web de ponta a ponta — do esquema do banco de dados ao último pixel.',
    bio: 'Desenvolvedor fullstack pleno com alguns anos de experiência em produção em toda a stack. Gosto de APIs limpas, código tipado e interfaces que respeitam o usuário.',
    location: 'Sua Cidade, País',
  },
  timeline: [
    {
      company: 'Empresa Atual',
      role: 'Desenvolvedor Fullstack',
      start: '2024-03',
      end: null,
      summary: 'Construção e manutenção de aplicações web voltadas ao cliente.',
      highlights: [
        'Lancei um fluxo de onboarding self-service que aumentou a ativação',
        'Liderei a migração de endpoints REST legados para uma camada de API tipada',
      ],
      tech: ['TypeScript', 'React', 'Node.js', 'PostgreSQL'],
    },
    {
      company: 'Empresa Anterior',
      role: 'Desenvolvedor de Software',
      start: '2022-06',
      end: '2024-02',
      summary: 'Atuação em toda a stack em um produto SaaS B2B.',
      highlights: [
        'Construí um dashboard de relatórios usado pela maioria das contas pagantes',
        'Reduzi o tempo de carregamento otimizando queries e o tamanho do bundle',
      ],
      tech: ['TypeScript', 'Vue', 'Express', 'MongoDB'],
    },
    {
      company: 'Primeira Empresa',
      role: 'Desenvolvedor Júnior',
      start: '2021-01',
      end: '2022-05',
      summary: 'Primeiro emprego na área; foco em frontend com crescente responsabilidade no backend.',
      highlights: [
        'Entreguei funcionalidades para clientes em React e mantive ferramentas internas',
        'Escrevi meus primeiros endpoints de API e testes de integração em produção',
      ],
      tech: ['JavaScript', 'React', 'Node.js'],
    },
  ],
  skillGroups: [
    {
      label: 'Frontend',
      kind: 'hard',
      skills: ['TypeScript', 'React', 'Vite', 'Tailwind CSS', 'Acessibilidade'],
    },
    {
      label: 'Backend',
      kind: 'hard',
      skills: ['Node.js', 'APIs REST', 'PostgreSQL', 'Redis', 'Docker'],
    },
    {
      label: 'Práticas',
      kind: 'hard',
      skills: ['Testes', 'CI/CD', 'Revisão de código', 'Observabilidade', 'Entrega ágil'],
    },
    {
      label: 'Habilidades interpessoais',
      kind: 'soft',
      skills: [
        'Comunicação escrita clara',
        'Resolução pragmática de problemas',
        'Mentoria de juniores',
        'Colaboração entre equipes',
        'Senso de dono',
      ],
    },
  ],
}
