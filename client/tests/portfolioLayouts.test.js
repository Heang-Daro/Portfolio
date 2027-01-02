import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { getContrastText, getInitials, SOCIAL_META } from '../src/components/layouts/layoutUtils.jsx';
import { formatPeriod } from '../src/components/layouts/layoutParts.jsx';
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

  it('formats date ranges from UTC dates', () => {
    expect(formatPeriod({ startDate: '2023-01-01T00:00:00.000Z', isCurrent: true })).toBe('2023 – Present');
    expect(formatPeriod({ startDate: '2021-06-01', endDate: '2023-01-01' })).toBe('2021 – 2023');
    expect(formatPeriod({ startDate: '2025-07-01' })).toBe('2025');
    expect(formatPeriod({})).toBe('');
  });

  describe.each(['transit-map', 'vinyl-sleeve', 'comic-panels', 'field-journal'])('%s layout', (themeSlug) => {
    const render = (content, themeSettings = {}) =>
      renderToStaticMarkup(
        createElement(PortfolioRenderer, {
          disableReveal: true,
          ...content,
          portfolio: { themeSlug, themeSettings },
        }),
      );
    const content = {
      profile: { fullName: 'Alex Rivera', username: 'alex', socialLinks: { github: 'https://github.com/alex' } },
      experience: [{ _id: '1', position: 'Engineer', company: 'Northstar', startDate: '2023-01-01' }],
      education: [{ _id: '1', degree: 'Computer Science', institution: 'State University', startDate: '2018-01-01' }],
      skills: [{ _id: '1', name: 'PostgreSQL', proficiencyLevel: 'Advanced' }],
      certificates: [{ _id: '1', title: 'Cloud Basics', issuer: 'Acme', issueDate: '2024-01-01' }],
      projects: [{ _id: '1', title: 'Fieldnotes', description: 'A workspace', technologies: ['React'] }],
      contactSection: 'Contact form here',
    };

    it('uses its own layout and shows every section once', () => {
      const html = render(content);
      expect(html).toContain('ph-form-tokens');
      for (const text of [
        'Engineer',
        'Computer Science',
        'PostgreSQL',
        'Cloud Basics',
        'Fieldnotes',
        'Contact form here',
        'https://github.com/alex',
      ]) {
        expect(html, text).toContain(text);
      }
      expect(html.match(/>Cloud Basics</g)).toHaveLength(1);
    });

    it('follows the chosen section order and visibility', () => {
      const html = render(content, {
        sectionOrder: ['projects', 'experience', 'skills'],
        sectionVisibility: { skills: false },
      });
      expect(html.indexOf('Fieldnotes')).toBeLessThan(html.indexOf('Northstar'));
      expect(html).not.toContain('PostgreSQL');
    });

    it('renders with an empty profile', () => {
      expect(render({ profile: {} })).toContain('Your name');
    });
  });
});
