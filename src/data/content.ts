import type { Locale } from './site';

export type ExperienceItem = {
  role: Record<Locale, string>;
  company: string;
  period: Record<Locale, string>;
  location: Record<Locale, string>;
  summary: Record<Locale, string>;
};

export type ProjectThumb = 'event-driven' | 'ai-agents';

export type ProjectItem = {
  name: string;
  href: string;
  liveHref?: string;
  tags: string[];
  status: Record<Locale, string>;
  description: Record<Locale, string>;
  thumb: ProjectThumb;
};

export type ExpertiseGroup = {
  title: Record<Locale, string>;
  items: string[];
  icon: 'backend' | 'frontend' | 'infra' | 'data' | 'architecture' | 'quality' | 'ai';
};

export type FocusItem = {
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  status: Record<Locale, string>;
  tone: 'progress' | 'planned';
  icon: 'ai' | 'distributed' | 'dotnet';
};

export type StatItem = {
  label: Record<Locale, string>;
  icon: 'years' | 'fullstack' | 'architecture' | 'ai';
};

export const ui = {
  skipToContent: { en: 'Skip to content', pt: 'Ir para o conteúdo' },
  nav: {
    home: { en: 'Home', pt: 'Início' },
    about: { en: 'About', pt: 'Sobre' },
    experience: { en: 'Experience', pt: 'Experiência' },
    projects: { en: 'Projects', pt: 'Projetos' },
    contact: { en: 'Contact', pt: 'Contato' },
  },
  langLabel: { en: 'Language', pt: 'Idioma' },
  openMenu: { en: 'Open menu', pt: 'Abrir menu' },
  closeMenu: { en: 'Close menu', pt: 'Fechar menu' },
  brandRole: { en: 'Senior Software Engineer', pt: 'Senior Software Engineer' },
  hero: {
    greeting: { en: 'Hello, I am', pt: 'Olá, eu sou' },
    badge: { en: 'Senior Software Engineer', pt: 'Senior Software Engineer' },
    roles: {
      en: 'Full Stack · Software Architecture · AI-assisted Engineering',
      pt: 'Full Stack · Arquitetura de Software · Desenvolvimento assistido por IA',
    },
    sub: {
      en: 'Full stack software engineer with 13+ years building and evolving digital products and corporate solutions — from business needs to production delivery.',
      pt: 'Engenheiro de software full stack com mais de 13 anos de experiência no desenvolvimento e evolução de produtos digitais e soluções corporativas — do entendimento do negócio à entrega em produção.',
    },
    github: { en: 'GitHub', pt: 'GitHub' },
    linkedin: { en: 'LinkedIn', pt: 'LinkedIn' },
    downloadCv: { en: 'Download CV', pt: 'Baixar currículo' },
    heartsLabel: { en: 'Energy', pt: 'Energia' },
  },
  stats: [
    {
      icon: 'years' as const,
      label: { en: '13+ years of experience', pt: '13+ anos de experiência' },
    },
    {
      icon: 'fullstack' as const,
      label: { en: 'Full Stack (Web & Backend)', pt: 'Full Stack (Web & Backend)' },
    },
    {
      icon: 'architecture' as const,
      label: {
        en: 'Architecture (systems & integrations)',
        pt: 'Arquitetura (sistemas e integrações)',
      },
    },
    {
      icon: 'ai' as const,
      label: { en: 'AI-assisted Engineering', pt: 'Desenvolvimento assistido por IA' },
    },
  ] satisfies StatItem[],
  expertise: {
    title: { en: 'Core skills', pt: 'Principais competências' },
  },
  projects: {
    title: { en: 'Featured projects', pt: 'Projetos em destaque' },
    viewAll: { en: 'View all projects', pt: 'Ver todos os projetos' },
    viewRepo: { en: 'Repository', pt: 'Repositório' },
    viewLive: { en: 'Live site', pt: 'Site ao vivo' },
  },
  experience: {
    title: { en: 'Professional experience', pt: 'Experiência profissional' },
  },
  education: {
    title: { en: 'Education', pt: 'Formação' },
    degree: {
      en: 'Bachelor’s in Information Systems',
      pt: 'Bacharelado em Sistemas de Informação',
    },
    school: 'Centro Universitário Capital',
    period: '2009–2013',
    status: { en: 'Completed', pt: 'Concluído' },
  },
  focus: {
    title: { en: 'Next Chapter', pt: 'Próximos desafios' },
  },
  landscape: {
    label: {
      en: 'Panoramic pixel-art landscape of a developer’s journey',
      pt: 'Paisagem panorâmica em pixel art da jornada do desenvolvedor',
    },
  },
  contact: {
    title: { en: 'Contact', pt: 'Contato' },
    subtitle: {
      en: 'Open to new opportunities and conversations about senior software engineering.',
      pt: 'Aberto a novas oportunidades e conversas sobre engenharia de software sênior.',
    },
    email: { en: 'Email', pt: 'E-mail' },
    linkedin: { en: 'LinkedIn', pt: 'LinkedIn' },
    github: { en: 'GitHub', pt: 'GitHub' },
  },
  footer: {
    backToTop: { en: 'Back to top', pt: 'Voltar ao topo' },
    builtWith: {
      en: 'Personal hiring portfolio. Built with Astro.',
      pt: 'Portfólio pessoal para candidaturas. Feito com Astro.',
    },
  },
  avatar: {
    label: {
      en: 'Photograph of Diego Fernandes de Oliveira, a software engineer with a beard and glasses, wearing a black cap and headphones in a purple-lit room',
      pt: 'Fotografia de Diego Fernandes de Oliveira, engenheiro de software de barba e óculos, com boné preto e fones de ouvido em um ambiente iluminado em roxo',
    },
  },
} as const;

export const experience: ExperienceItem[] = [
  {
    role: { en: 'Software Engineer', pt: 'Software Engineer' },
    company: 'Thepes',
    period: { en: 'May 2024 – Present', pt: 'Maio de 2024 – atual' },
    location: { en: 'Remote, São Paulo', pt: 'Remoto, São Paulo' },
    summary: {
      en: 'Building and evolving scalable digital products — from understanding business needs through solution development, technical decisions, and production delivery.',
      pt: 'Construção e evolução de produtos digitais escaláveis, com participação no entendimento das necessidades do negócio, desenvolvimento de soluções, decisões técnicas e entregas em produção.',
    },
  },
  {
    role: { en: 'Software Engineer', pt: 'Software Engineer' },
    company: 'Via',
    period: { en: 'June 2021 – April 2024', pt: 'Junho de 2021 – abril de 2024' },
    location: { en: 'São Paulo, SP', pt: 'São Paulo, SP' },
    summary: {
      en: 'Developed and evolved large-scale digital products, including technical solution design, feature implementation, and collaboration on architecture, testing, and security processes.',
      pt: 'Desenvolvimento e evolução de produtos digitais de grande escala, incluindo definição de soluções técnicas, implementação de funcionalidades e colaboração em processos de arquitetura, testes e segurança.',
    },
  },
  {
    role: { en: 'Full Stack Developer', pt: 'Desenvolvedor Full Stack' },
    company: 'i9XP Tecnologia',
    period: { en: 'September 2019 – June 2021', pt: 'Setembro de 2019 – junho de 2021' },
    location: { en: 'São Paulo, SP', pt: 'São Paulo, SP' },
    summary: {
      en: 'Developed and evolved e-commerce solutions, integrations, and continuous improvements for digital platforms.',
      pt: 'Desenvolvimento e evolução de soluções para e-commerce, integrações e melhorias contínuas de plataformas digitais.',
    },
  },
  {
    role: { en: 'Mid-level Developer Analyst', pt: 'Analista Desenvolvedor Pleno' },
    company: 'JUST DIGITAL',
    period: { en: 'June 2019 – August 2019', pt: 'Junho de 2019 – agosto de 2019' },
    location: { en: 'São Paulo, SP', pt: 'São Paulo, SP' },
    summary: {
      en: 'Developed and maintained features for proposal analysis and processing flows, business rules, and internal processes.',
      pt: 'Desenvolvimento e manutenção de funcionalidades voltadas a fluxos de análise e processamento de propostas, regras de negócio e processos internos.',
    },
  },
  {
    role: { en: 'Developer', pt: 'Desenvolvedor' },
    company: 'JumpTech',
    period: { en: 'September 2013 – May 2019', pt: 'Setembro de 2013 – maio de 2019' },
    location: { en: 'São Paulo, SP', pt: 'São Paulo, SP' },
    summary: {
      en: 'Built enterprise solutions across market sectors, including applications and features for corporate demands.',
      pt: 'Desenvolvimento de soluções empresariais para diferentes setores do mercado, incluindo aplicações e funcionalidades voltadas a demandas corporativas.',
    },
  },
];

export const expertise: ExpertiseGroup[] = [
  {
    title: { en: 'Backend', pt: 'Backend' },
    icon: 'backend',
    items: ['Node.js', 'TypeScript', 'NestJS', 'C#', 'PHP'],
  },
  {
    title: { en: 'Frontend', pt: 'Frontend' },
    icon: 'frontend',
    items: ['React', 'Next.js', 'HTML', 'CSS', 'Tailwind'],
  },
  {
    title: { en: 'Infrastructure', pt: 'Infraestrutura' },
    icon: 'infra',
    items: ['Docker', 'GCP', 'Nginx', 'CI/CD', 'Git'],
  },
  {
    title: { en: 'Data', pt: 'Dados' },
    icon: 'data',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'],
  },
  {
    title: { en: 'Architecture', pt: 'Arquitetura' },
    icon: 'architecture',
    items: ['System design', 'Integrations', 'Cloud', 'Product delivery'],
  },
  {
    title: { en: 'AI-assisted Engineering', pt: 'AI-assisted Engineering' },
    icon: 'ai',
    items: [
      'AI Agents',
      'Context Engineering',
      'Skills',
      'Prompt Engineering',
      'AI-assisted Development',
      'Engineering Workflows',
    ],
  },
  {
    title: { en: 'Quality', pt: 'Qualidade' },
    icon: 'quality',
    items: ['Testing', 'Security collaboration', 'Maintainability'],
  },
];

export const focusItems: FocusItem[] = [
  {
    title: { en: 'AI Engineering', pt: 'Engenharia de IA' },
    description: {
      en: 'Deepening my expertise in building AI-powered applications with LLMs, RAG, embeddings, agent orchestration, and automated evaluations.',
      pt: 'Aprofundamento no desenvolvimento de aplicações inteligentes com LLMs, RAG, embeddings, orquestração de agentes e avaliações automatizadas.',
    },
    status: { en: 'Deepening expertise', pt: 'Em aprofundamento' },
    tone: 'progress',
    icon: 'ai',
  },
  {
    title: { en: 'Distributed systems', pt: 'Sistemas distribuídos' },
    description: {
      en: 'Going deeper on reliability patterns around messaging, outbox, and idempotency.',
      pt: 'Aprofundar padrões de confiabilidade com mensageria, outbox e idempotência.',
    },
    status: { en: 'Planned', pt: 'Planejado' },
    tone: 'planned',
    icon: 'distributed',
  },
  {
    title: { en: 'C# and .NET', pt: 'C# e .NET' },
    description: {
      en: 'Expanding existing C# experience into stronger .NET product work.',
      pt: 'Expandir a experiência atual em C# para mais produto em .NET.',
    },
    status: { en: 'Planned', pt: 'Planejado' },
    tone: 'planned',
    icon: 'dotnet',
  },
];

export const projects: ProjectItem[] = [
  {
    name: 'event-driven-order-platform',
    href: 'https://github.com/diegooverride/event-driven-order-platform',
    tags: ['NestJS', 'Kafka', 'Outbox', 'PostgreSQL'],
    status: { en: 'Public MVP', pt: 'MVP público' },
    thumb: 'event-driven',
    description: {
      en: 'Event-driven order flow: create order → transactional outbox → Kafka → idempotent consumer → retry and DLQ. A small reliability sample, not a production platform.',
      pt: 'Fluxo de pedidos event-driven: criar pedido → outbox transacional → Kafka → consumer idempotente → retry e DLQ. Amostra pequena de confiabilidade, não uma plataforma em produção.',
    },
  },
  {
    name: 'ai-engineering-agents',
    href: 'https://github.com/diegooverride/ai-engineering-agents',
    tags: ['NestJS', 'Agents', 'HITL', 'Evals'],
    status: { en: 'Learning demo', pt: 'Demo de aprendizado' },
    thumb: 'ai-agents',
    description: {
      en: 'AI-assisted engineering agents with specialized roles, stub tools, structured outputs, human-in-the-loop review, and eval smoke tests. A small learning demo, not a production system.',
      pt: 'Agentes de engenharia assistidos por IA com papéis especializados, tools stub, saídas estruturadas, revisão human-in-the-loop e evals. Demo pequena de aprendizado, não um sistema em produção.',
    },
  },
];

export function t<T extends Record<Locale, string>>(dict: T, locale: Locale): string {
  return dict[locale];
}
