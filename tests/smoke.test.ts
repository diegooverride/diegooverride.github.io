import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { experience, projects, expertise, ui } from '../src/data/content';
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
    expect(expertise.length).toBeGreaterThanOrEqual(4);
    for (const group of expertise) {
      expect(group.items.length).toBeGreaterThan(0);
    }
  });

  it('provides EN and PT UI strings', () => {
    expect(ui.hero.headline.en.length).toBeGreaterThan(10);
    expect(ui.hero.headline.pt.length).toBeGreaterThan(10);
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
