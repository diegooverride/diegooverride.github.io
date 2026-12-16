export const site = {
  name: 'Diego Fernandes de Oliveira',
  shortName: 'Diego',
  brandLine: 'Diego Fernandes',
  title: {
    en: 'Diego Fernandes — Senior Software Engineer',
    pt: 'Diego Fernandes — Senior Software Engineer',
  },
  description: {
    en: 'Full stack software engineer with 13+ years building and evolving digital products. Based in São Paulo, Brazil.',
    pt: 'Engenheiro de software full stack com mais de 13 anos construindo e evoluindo produtos digitais. São Paulo, Brasil.',
  },
  url: 'https://diegooverride.github.io',
  locale: {
    en: 'en_US',
    pt: 'pt_BR',
  },
  location: {
    en: 'São Paulo, Brazil',
    pt: 'São Paulo, Brasil',
  },
  email: 'diego.override@gmail.com',
  phone: '+55 11 98749-6121',
  phoneHref: 'tel:+5511987496121',
  linkedin: 'https://www.linkedin.com/in/diego-override/',
  github: 'https://github.com/diegooverride',
  /**
   * CV download hook: set to a public path (e.g. '/cv/diego-fernandes.pdf')
   * when a PDF is added under public/. Leave null to hide the button.
   */
  cvPdfHref: null as string | null,
} as const;

export type Locale = 'en' | 'pt';
