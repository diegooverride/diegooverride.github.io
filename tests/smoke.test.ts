import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { experience, projects, expertise, focusItems, ui } from '../src/data/content';
import { site } from '../src/data/site';

describe('portfolio content smoke', () => {
  it('exposes contact channels from the approved CV', () => {
    expect(site.email).toBe('diego.override@gmail.com');
    expect(site.linkedin).toContain('diego-override');
    expect(site.github).toBe('https://github.com/diegooverride');
    expect(site.phone).toContain('98749-6121');
  });

  it('lists exact CV employers in order', () => {
    expect(experience.map((job) => job.company)).toEqual([
      'Thepes',
      'Via',
      'i9XP Tecnologia',
      'JUST DIGITAL',
      'JumpTech',
    ]);
  });

  it('features honest engineering project repos without commercial Override pitch', () => {
    expect(projects.map((project) => project.slug)).toEqual([
      'event-driven-order-platform',
      'ai-engineering-agents',
    ]);
    expect(projects.map((project) => project.title)).toEqual([
      'Event-Driven Order Platform',
      'AI Engineering Agents',
    ]);
    expect(projects.every((project) => project.slug !== 'override-site')).toBe(true);
    for (const project of projects) {
      expect(project.href).toMatch(/^https:\/\/github\.com\/diegooverride\//);
      expect(project.thumb).toBeTruthy();
    }
  });

  it('avoids inflated AI marketing copy in featured projects', () => {
    const blob = projects
      .map((project) => `${project.description.en} ${project.description.pt} ${project.status.en}`)
      .join(' ')
      .toLowerCase();
    expect(blob).not.toMatch(/\bcraft\b/);
    expect(blob).not.toMatch(/\btenure\b/);
    expect(blob).not.toMatch(/interview-defensible/);
    expect(blob).not.toMatch(/not a production/);
  });

  it('keeps CV download hidden until a PDF path is configured', () => {
    expect(site.cvPdfHref).toBeNull();
  });

  it('keeps twelve expertise groups including AI-assisted Engineering', () => {
    expect(expertise.length).toBe(12);
    expect(expertise.some((group) => group.title.en === 'AI-assisted Engineering')).toBe(true);
    expect(expertise[0]?.title.pt).toBe('Linguagens');
    for (const group of expertise) {
      expect(group.items.length).toBeGreaterThan(0);
    }
  });

  it('positions AI-assisted work without junior framing', () => {
    expect(ui.stats.find((s) => s.icon === 'ai')?.label.en).toBe('AI-assisted Engineering');
    expect(ui.stats.find((s) => s.icon === 'ai')?.label.pt).toBe('Desenvolvimento assistido por IA');
    expect(ui.hero.roles.en).toContain('AI-assisted Engineering');
    expect(ui.hero.roles.pt).toContain('Desenvolvimento assistido por IA');
    expect(ui.hero.sub.en).toContain('Senior Software Engineer');
    expect(ui.hero.subMore.en.toLowerCase()).toContain('end-to-end');
    const focusAi = focusItems[0];
    expect(focusAi?.title.en).toBe('AI Engineering');
    expect(focusAi?.status.en).toBe('In progress');
    expect(focusAi?.status.pt).toBe('Em aprofundamento');
    const blob = `${focusAi?.description.en} ${focusAi?.description.pt}`.toLowerCase();
    expect(blob).not.toMatch(/iniciante|básico|em evolução|growing|beginner/);
  });

  it('keeps CPD focused on AI Engineering only', () => {
    expect(focusItems).toHaveLength(1);
    expect(focusItems[0]?.tone).toBe('progress');
    expect(ui.focus.title.en).toBe('Continuous Professional Development');
    expect(ui.focus.title.pt).toBe('Desenvolvimento profissional contínuo');
    expect(expertise.some((g) => g.items.includes('C#'))).toBe(true);
    expect(expertise.some((g) => g.title.en === 'Messaging')).toBe(true);
  });

  it('uses the approved contact headline', () => {
    expect(ui.contact.title.pt).toBe('Vamos construir algo juntos?');
    expect(ui.contact.title.en).toBe("Let's build something together.");
  });

  it('provides EN and PT UI strings', () => {
    expect(ui.hero.greeting.en.length).toBeGreaterThan(3);
    expect(ui.hero.greeting.pt.length).toBeGreaterThan(3);
    expect(ui.nav.home.en).toBe('Home');
    expect(ui.nav.home.pt).toBe('Início');
  });

  it('does not expose a Blog nav item until content exists', () => {
    expect(Object.keys(ui.nav)).not.toContain('blog');
  });
});

describe('site config smoke', () => {
  it('has Astro site URL for GitHub Pages', () => {
    const config = readFileSync(resolve('astro.config.mjs'), 'utf8');
    expect(config).toContain("site: 'https://diegooverride.github.io'");
  });

  it('ships robots and favicon', () => {
    expect(existsSync(resolve('public/robots.txt'))).toBe(true);
    expect(existsSync(resolve('public/favicon.svg'))).toBe(true);
    expect(existsSync(resolve('public/og.svg'))).toBe(true);
  });
});
