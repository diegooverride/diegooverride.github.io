import type { Locale } from './site';

export type ExperienceItem = {
  role: Record<Locale, string>;
  company: string;
  period: Record<Locale, string>;
  location: Record<Locale, string>;
  summary: Record<Locale, string>;
};

export type ProjectItem = {
  name: string;
  href: string;
  liveHref?: string;
  tags: string[];
  description: Record<Locale, string>;
};

export type ExpertiseGroup = {
  title: Record<Locale, string>;
  items: string[];
};

export const ui = {
  skipToContent: { en: 'Skip to content', pt: 'Ir para o conteúdo' },
  nav: {
    about: { en: 'About', pt: 'Sobre' },
    experience: { en: 'Experience', pt: 'Experiência' },
    expertise: { en: 'Expertise', pt: 'Competências' },
    projects: { en: 'Projects', pt: 'Projetos' },
    education: { en: 'Education', pt: 'Formação' },
    contact: { en: 'Contact', pt: 'Contato' },
  },
  langLabel: { en: 'Language', pt: 'Idioma' },
  openMenu: { en: 'Open menu', pt: 'Abrir menu' },
  closeMenu: { en: 'Close menu', pt: 'Fechar menu' },
  hero: {
    role: { en: 'Software Engineer · Full Stack', pt: 'Engenheiro de Software · Full Stack' },
    headline: {
      en: 'Building reliable digital products end to end.',
      pt: 'Construindo produtos digitais confiáveis de ponta a ponta.',
    },
    sub: {
      en: '13+ years from business needs to production — backend, frontend, integrations, cloud, and architecture decisions.',
      pt: 'Mais de 13 anos do entendimento do negócio à produção — backend, frontend, integrações, nuvem e decisões de arquitetura.',
    },
    ctaProjects: { en: 'View projects', pt: 'Ver projetos' },
    ctaContact: { en: 'Get in touch', pt: 'Fale comigo' },
  },
  about: {
    title: { en: 'About', pt: 'Sobre' },
    body: {
      en: 'Full stack software engineer focused on technical quality, scalability, and business value. I work across the product lifecycle — understanding requirements, designing solutions, shipping to production, and iterating with care.',
      pt: 'Engenheiro de software full stack com foco em qualidade técnica, escalabilidade e valor para o negócio. Atuo do entendimento das necessidades à entrega em produção, com experiência em backend, frontend, integrações, computação em nuvem e decisões de arquitetura.',
    },
  },
  experience: {
    title: { en: 'Experience', pt: 'Experiência' },
    subtitle: {
      en: 'Roles and scope as listed on my CV — no inflated metrics.',
      pt: 'Cargos e escopo conforme o CV — sem métricas inventadas.',
    },
  },
  expertise: {
    title: { en: 'Expertise', pt: 'Competências' },
    subtitle: {
      en: 'Stack breadth with different depth per area.',
      pt: 'Amplitude de stack com profundidade diferente por área.',
    },
  },
  projects: {
    title: { en: 'Engineering projects', pt: 'Projetos de engenharia' },
    subtitle: {
      en: 'Public repositories you can clone and inspect.',
      pt: 'Repositórios públicos para clonar e inspecionar.',
    },
    viewRepo: { en: 'View repository', pt: 'Ver repositório' },
    viewLive: { en: 'Live site', pt: 'Site ao vivo' },
  },
  education: {
    title: { en: 'Education', pt: 'Formação' },
    degree: {
      en: 'Bachelor’s in Information Systems',
      pt: 'Bacharelado em Sistemas de Informação',
    },
    school: 'Centro Universitário Capital',
    period: '2009–2013',
  },
  contact: {
    title: { en: 'Contact', pt: 'Contato' },
    subtitle: {
      en: 'Open to senior software engineering conversations.',
      pt: 'Aberto a conversas sobre engenharia de software sênior.',
    },
    email: { en: 'Email', pt: 'E-mail' },
    linkedin: { en: 'LinkedIn', pt: 'LinkedIn' },
    github: { en: 'GitHub', pt: 'GitHub' },
    phone: { en: 'Phone', pt: 'Telefone' },
  },
  footer: {
    builtWith: {
      en: 'Personal hiring portfolio. Built with Astro.',
      pt: 'Portfólio pessoal para candidaturas. Feito com Astro.',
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
    items: ['Node.js', 'TypeScript', 'JavaScript', 'NestJS', 'C#', 'PHP', 'Python', 'Elixir'],
  },
  {
    title: { en: 'Frontend', pt: 'Frontend' },
    items: ['React', 'Next.js', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    title: { en: 'Data', pt: 'Dados' },
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'],
  },
  {
    title: { en: 'Cloud & DevOps', pt: 'Cloud e DevOps' },
    items: ['Google Cloud Platform (GCP)', 'Docker', 'Nginx', 'Git', 'CI/CD'],
  },
];

export const projects: ProjectItem[] = [
  {
    name: 'event-driven-order-platform',
    href: 'https://github.com/diegooverride/event-driven-order-platform',
    tags: ['NestJS', 'Kafka', 'Outbox', 'PostgreSQL'],
    description: {
      en: 'Event-driven order processing: create order → transactional outbox → Kafka → idempotent consumer → retry + DLQ. Interview-defensible reliability path.',
      pt: 'Processamento de pedidos event-driven: criar pedido → outbox transacional → Kafka → consumer idempotente → retry + DLQ. Caminho de confiabilidade defensável em entrevista.',
    },
  },
  {
    name: 'ai-engineering-agents',
    href: 'https://github.com/diegooverride/ai-engineering-agents',
    tags: ['NestJS', 'Agents', 'HITL', 'Evals'],
    description: {
      en: 'AI-assisted engineering agents with specialized roles, stub tools, structured outputs, human-in-the-loop, and eval smoke tests — craft demo, not inflated AI tenure.',
      pt: 'Agentes de engenharia assistidos por IA com papéis especializados, tools stub, saídas estruturadas, human-in-the-loop e evals — demo de craft, sem tenure de IA inflada.',
    },
  },
  {
    name: 'override-site',
    href: 'https://github.com/diegooverride/override-site',
    liveHref: 'https://override.dev.br',
    tags: ['Next.js', 'Tailwind', 'SMTP'],
    description: {
      en: 'Public product site (Next.js) with contact flow over SMTP — treated here as a shipped engineering artifact, not a company pitch.',
      pt: 'Site de produto público (Next.js) com formulário de contato via SMTP — tratado aqui como artefato de engenharia entregue, não como pitch comercial.',
    },
  },
];

export function t<T extends Record<Locale, string>>(dict: T, locale: Locale): string {
  return dict[locale];
}
