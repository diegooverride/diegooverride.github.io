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

  it('links only real engineering project repos', () => {
    expect(projects.map((project) => project.name)).toEqual([
      'event-driven-order-platform',
      'ai-engineering-agents',
      'override-site',
    ]);
    for (const project of projects) {
      expect(project.href).toMatch(/^https:\/\/github\.com\/diegooverride\//);
    }
  });

  it('keeps expertise groups non-empty', () => {
    expect(expertise.length).toBe(6);
    for (const group of expertise) {
      expect(group.items.length).toBeGreaterThan(0);
    }
  });

  it('keeps focus items honest about status', () => {
    expect(focusItems).toHaveLength(3);
    expect(focusItems[0]?.tone).toBe('progress');
    expect(focusItems.slice(1).every((item) => item.tone === 'planned')).toBe(true);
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
