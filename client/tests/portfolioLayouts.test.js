import { describe, expect, it } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { getContrastText, getInitials, SOCIAL_META } from '../src/components/layouts/layoutUtils.jsx';
import { PortfolioRenderer } from '../src/components/PortfolioRenderer.jsx';

describe('Layout utilities and PortfolioRenderer', () => {
  it('computes accessible contrast text colors for light and dark hex values', () => {
    expect(getContrastText('#ffffff')).toBe('#0f172a');
    expect(getContrastText('#facc15')).toBe('#0f172a');
    expect(getContrastText('#09090b')).toBe('#f8fafc');
    expect(getContrastText('#1e1035')).toBe('#f8fafc');
  });

  it('extracts initials cleanly', () => {
    expect(getInitials('Alex Rivera')).toBe('AR');
    expect(getInitials('Heang')).toBe('H');
    expect(getInitials('')).toBe('PH');
  });

  it('exports social metadata and PortfolioRenderer component', () => {
    expect(SOCIAL_META.map((s) => s.key)).toContain('github');
    expect(typeof PortfolioRenderer).toBe('function');
  });

  it.each(['swiss-grid', 'synthwave', 'luxe-serif', 'scrapbook', 'comic-pop', 'botanical', 'cyber-hud', 'zen-ink'])('renders the %s layout with sample data', (slug) => {
    const html = renderToStaticMarkup(
      createElement(PortfolioRenderer, {
        profile: { fullName: 'Alex Rivera', username: 'alex', professionalTitle: 'Designer', bio: 'Hello', socialLinks: { github: 'https://github.com' } },
        portfolio: { themeSlug: slug },
        experience: [{ _id: 'e1', position: 'Engineer', company: 'Acme', startDate: '2022-01-01', isCurrent: true }],
        education: [{ _id: 'd1', degree: 'B.Sc.', institution: 'Uni', startDate: '2018-01-01', endDate: '2022-01-01' }],
        skills: [{ _id: 's1', name: 'React', proficiencyLevel: 'Expert' }],
        projects: [{ _id: 'p1', title: 'Aster', description: 'Banking', technologies: ['React'], liveDemoUrl: 'https://example.com' }],
        disableReveal: true,
      }),
    );
    expect(html).toContain(`data-theme="${slug}"`);
    expect(html).toContain('Alex Rivera');
    expect(html).toContain('Aster');
    expect(html).toContain('Acme');
  });
});
