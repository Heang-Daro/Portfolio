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

  it.each(['swiss-grid', 'synthwave', 'luxe-serif', 'scrapbook', 'comic-pop', 'botanical', 'cyber-hud', 'zen-ink', 'angkor-heritage', 'royal-silk', 'lotus-pond'])('renders the %s layout with sample data', (slug) => {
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

  it.each(['angkor-heritage', 'royal-silk', 'lotus-pond'])('renders bilingual Khmer headings and native certificates in %s', (slug) => {
    const html = renderToStaticMarkup(
      createElement(PortfolioRenderer, {
        profile: { fullName: 'Sok Dara', username: 'sokdara', socialLinks: {} },
        portfolio: { themeSlug: slug },
        experience: [{ _id: 'e1', position: 'Engineer', company: 'Acme', startDate: '2022-01-01', isCurrent: true }],
        certificates: [{ _id: 'c1', title: 'Cloud Cert', issuer: 'AWS', issueDate: '2024-01-01' }],
        disableReveal: true,
      }),
    );
    expect(html).toContain('បទពិសោធន៍ការងារ');
    expect(html).toContain('វិញ្ញាបនបត្រ');
    expect(html.split('Cloud Cert').length - 1).toBe(1);
  });
});

