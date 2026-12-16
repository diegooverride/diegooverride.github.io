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
  /** Editorial display title */
  title: string;
  /** Repo slug (for tests / internals) */
  slug: string;
  href: string;
  liveHref?: string;
  tags: string[];
  status: Record<Locale, string>;
  description: Record<Locale, string>;
  thumb: ProjectThumb;
};

export type ExpertiseIcon =
  | 'languages'
  | 'backend'
  | 'frontend'
  | 'data'
  | 'architecture'
  | 'integration'
  | 'infra'
  | 'performance'
  | 'messaging'
  | 'quality'
  | 'devops'
  | 'ai';

export type ExpertiseGroup = {
  title: Record<Locale, string>;
  items: string[];
  icon: ExpertiseIcon;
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
      en: 'Senior Software Engineer with over 13 years of experience building and evolving enterprise systems, web applications, and digital platforms.',
      pt: 'Engenheiro de software sênior com mais de 13 anos de experiência na construção e evolução de sistemas corporativos, aplicações web e plataformas digitais.',
    },
    subMore: {
      en: 'End-to-end involvement, from requirements analysis and architectural design to implementation, integration, quality assurance, and production delivery, with a focus on scalability, security, and maintainability.',
      pt: 'Atuação de ponta a ponta, desde a análise de requisitos e definição de soluções arquiteturais até a implementação, integração, qualidade e entrega em produção, com foco em escalabilidade, segurança e manutenibilidade.',
    },
    github: { en: 'GitHub', pt: 'GitHub' },
    linkedin: { en: 'LinkedIn', pt: 'LinkedIn' },
    downloadCv: { en: 'Download CV', pt: 'Baixar currículo' },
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
      en: 'Panoramic pixel-art landscape of a developer’s journey — tree, lantern, mountains, lake, sun, path, and flag',
      pt: 'Paisagem panorâmica em pixel art da jornada do desenvolvedor — árvore, lanterna, montanhas, lago, sol, caminho e bandeira',
    },
  },
  contact: {
    title: {
      en: "Let's build something together.",
      pt: 'Vamos construir algo juntos?',
    },
    subtitle: {
      en: 'Open to conversations about senior software engineering, architecture, and AI-assisted delivery.',
      pt: 'Aberto a conversas sobre engenharia de software sênior, arquitetura e entrega assistida por IA.',
    },
    email: { en: 'Email', pt: 'E-mail' },
    linkedin: { en: 'LinkedIn', pt: 'LinkedIn' },
    github: { en: 'GitHub', pt: 'GitHub' },
  },
  footer: {
    backToTop: { en: 'Back to top', pt: 'Voltar ao topo' },
    builtWith: {
      en: 'Portfolio built with Astro.',
      pt: 'Portfólio feito com Astro.',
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
      en: 'End-to-end ownership on scalable digital products: clarifying business requirements, shaping technical solutions and architecture decisions, implementing features, and delivering to production.',
      pt: 'Atuação de ponta a ponta em produtos digitais escaláveis: entendimento de requisitos de negócio, definição de soluções e decisões técnicas, implementação e entrega em produção.',
    },
  },
  {
    role: { en: 'Software Engineer', pt: 'Software Engineer' },
    company: 'Via',
    period: { en: 'June 2021 – April 2024', pt: 'Junho de 2021 – abril de 2024' },
    location: { en: 'São Paulo, SP', pt: 'São Paulo, SP' },
    summary: {
      en: 'Built and evolved large-scale digital products — technical solution design, feature delivery, and collaboration on architecture, automated testing, and security practices in production environments.',
      pt: 'Desenvolvimento e evolução de produtos digitais de grande escala — definição de soluções técnicas, entrega de funcionalidades e colaboração em arquitetura, testes automatizados e práticas de segurança em produção.',
    },
  },
  {
    role: { en: 'Full Stack Developer', pt: 'Desenvolvedor Full Stack' },
    company: 'i9XP Tecnologia',
    period: { en: 'September 2019 – June 2021', pt: 'Setembro de 2019 – junho de 2021' },
    location: { en: 'São Paulo, SP', pt: 'São Paulo, SP' },
    summary: {
      en: 'Delivered and evolved e-commerce platforms with continuous improvements and corporate system integrations across the stack.',
      pt: 'Entrega e evolução de plataformas de e-commerce, com melhorias contínuas e integrações corporativas ao longo do stack.',
    },
  },
  {
    role: { en: 'Mid-level Developer Analyst', pt: 'Analista Desenvolvedor Pleno' },
    company: 'JUST DIGITAL',
    period: { en: 'June 2019 – August 2019', pt: 'Junho de 2019 – agosto de 2019' },
    location: { en: 'São Paulo, SP', pt: 'São Paulo, SP' },
    summary: {
      en: 'Implemented and maintained proposal analysis and processing flows, encoding business rules and supporting internal operational processes.',
      pt: 'Implementação e manutenção de fluxos de análise e processamento de propostas, com regras de negócio e suporte a processos operacionais internos.',
    },
  },
  {
    role: { en: 'Developer', pt: 'Desenvolvedor' },
    company: 'JumpTech',
    period: { en: 'September 2013 – May 2019', pt: 'Setembro de 2013 – maio de 2019' },
    location: { en: 'São Paulo, SP', pt: 'São Paulo, SP' },
    summary: {
      en: 'Developed enterprise applications and features for corporate clients across market sectors, from requirements through delivery.',
      pt: 'Desenvolvimento de aplicações e funcionalidades empresariais para clientes corporativos em diferentes setores — dos requisitos à entrega.',
    },
  },
];

export const expertise: ExpertiseGroup[] = [
  {
    title: { en: 'Languages', pt: 'Linguagens' },
    icon: 'languages',
    items: ['TypeScript', 'JavaScript', 'C#', 'PHP'],
  },
  {
    title: { en: 'Backend', pt: 'Backend' },
    icon: 'backend',
    items: ['Node.js', 'NestJS', 'REST APIs', 'Business rules'],
  },
  {
    title: { en: 'Frontend', pt: 'Frontend' },
    icon: 'frontend',
    items: ['React', 'Next.js', 'Vue.js', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    title: { en: 'Databases', pt: 'Banco de dados' },
    icon: 'data',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Data modeling'],
  },
  {
    title: { en: 'Software architecture', pt: 'Arquitetura de software' },
    icon: 'architecture',
    items: ['System Design', 'Microservices', 'Layered architecture'],
  },
  {
    title: { en: 'System integration', pt: 'Integração de sistemas' },
    icon: 'integration',
    items: ['REST APIs', 'Enterprise integrations'],
  },
  {
    title: { en: 'Cloud & Infrastructure', pt: 'Cloud & Infraestrutura' },
    icon: 'infra',
    items: ['Google Cloud Platform', 'Docker', 'Nginx', 'Linux', 'Azure'],
  },
  {
    title: { en: 'Performance & Scalability', pt: 'Performance & Escalabilidade' },
    icon: 'performance',
    items: ['Redis', 'Caching', 'Async processing', 'Load testing'],
  },
  {
    title: { en: 'Messaging', pt: 'Mensageria' },
    icon: 'messaging',
    items: ['Kafka', 'Queues', 'Event processing'],
  },
  {
    title: { en: 'Quality & Security', pt: 'Qualidade & Segurança' },
    icon: 'quality',
    items: ['Automated tests', 'Code Review', 'Regression testing', 'Security collaboration'],
  },
  {
    title: { en: 'DevOps & Delivery', pt: 'DevOps & Entrega' },
    icon: 'devops',
    items: ['Git', 'GitHub', 'CI/CD', 'Pull Requests', 'Release management'],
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
    ],
  },
];

export const focusItems: FocusItem[] = [
  {
    title: { en: 'AI Engineering', pt: 'Engenharia de IA' },
    description: {
      en: 'Deepening expertise in LLMs, RAG, embeddings, agents, and automated evaluations — distinct from day-to-day AI-assisted engineering practice.',
      pt: 'Aprofundamento em LLMs, RAG, embeddings, agentes e avaliações automatizadas — separado da prática cotidiana de engenharia assistida por IA.',
    },
    status: { en: 'Deepening expertise', pt: 'Em aprofundamento' },
    tone: 'progress',
    icon: 'ai',
  },
  {
    title: { en: 'Distributed systems', pt: 'Sistemas distribuídos' },
    description: {
      en: 'Going deeper on event-driven architecture, messaging, resilience, and observability.',
      pt: 'Aprofundar arquitetura orientada a eventos, mensageria, resiliência e observabilidade.',
    },
    status: { en: 'Planned', pt: 'Planejado' },
    tone: 'planned',
    icon: 'distributed',
  },
  {
    title: { en: 'C# and .NET', pt: 'C# e .NET' },
    description: {
      en: 'Expanding existing C# experience into modern architectures and distributed .NET solutions.',
      pt: 'Expandir a experiência atual em C# para arquiteturas modernas e soluções distribuídas em .NET.',
    },
    status: { en: 'Planned', pt: 'Planejado' },
    tone: 'planned',
    icon: 'dotnet',
  },
];

export const projects: ProjectItem[] = [
  {
    title: 'Event-Driven Order Platform',
    slug: 'event-driven-order-platform',
    href: 'https://github.com/diegooverride/event-driven-order-platform',
    tags: ['NestJS', 'Kafka', 'Outbox', 'PostgreSQL'],
    status: { en: 'MVP', pt: 'MVP' },
    thumb: 'event-driven',
    description: {
      en: 'Demonstrative event-driven architecture exploring reliability patterns in distributed systems. Implements order processing, Transactional Outbox, Kafka messaging, idempotent consumers, retry policies, and a Dead Letter Queue.',
      pt: 'Projeto demonstrativo de arquitetura orientada a eventos, explorando padrões de confiabilidade em sistemas distribuídos. Implementa processamento de pedidos, Transactional Outbox, mensageria com Kafka, consumidores idempotentes, políticas de retry e Dead Letter Queue.',
    },
  },
  {
    title: 'AI Engineering Agents',
    slug: 'ai-engineering-agents',
    href: 'https://github.com/diegooverride/ai-engineering-agents',
    tags: ['NestJS', 'Agents', 'HITL', 'Evals'],
    status: { en: 'Experimental demo', pt: 'Demo experimental' },
    thumb: 'ai-agents',
    description: {
      en: 'Experimental AI-assisted engineering project exploring orchestration of specialized agents across software development stages. Demonstrates structured workflows, tool integration, human-in-the-loop review, and evaluation mechanisms.',
      pt: 'Projeto experimental de engenharia assistida por IA, explorando a orquestração de agentes especializados em diferentes etapas do desenvolvimento de software. Demonstra workflows estruturados, integração de ferramentas, revisão human-in-the-loop e mecanismos de avaliação.',
    },
  },
];

export function t<T extends Record<Locale, string>>(dict: T, locale: Locale): string {
  return dict[locale];
}
