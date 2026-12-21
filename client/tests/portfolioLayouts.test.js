import { describe, expect, it } from 'vitest';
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
});
