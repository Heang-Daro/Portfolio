import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';
import { clearTestDb, setupTestDb, teardownTestDb } from './setup.js';

beforeAll(async () => {
  await setupTestDb();
});

beforeEach(async () => {
  await clearTestDb();
});

afterAll(async () => {
  await teardownTestDb();
});

async function registerUser(email, username) {
  const res = await request(app).post('/api/v1/auth/register').send({
    fullName: username,
    email,
    password: 'Password123!',
    username,
  });
  return res.body.data.accessToken;
}

describe('Themes, Portfolio Settings & Resume PDF Export', () => {
  it('lists the built-in themes and updates portfolio theme without altering content', async () => {
    const token = await registerUser('theme@example.com', 'themeuser');

    const themesRes = await request(app).get('/api/v1/themes');
    expect(themesRes.status).toBe(200);
    expect(themesRes.body.data.themes.map((t) => t.slug)).toEqual([
      'minimal',
      'modern',
      'creative',
      'developer',
      'bento-grid',
      'glass',
      'neo-brutalism',
      'timeline',
      'sidebar',
      'magazine',
      'desktop-os',
      'rpg-quest',
      'streaming',
      'blueprint',
      'aurora-orbit',
      'transit-map',
      'vinyl-sleeve',
      'comic-panels',
      'field-journal',
    ]);
    expect(themesRes.body.data.themes[0].category).toBe('Anyone');

    // Add a skill first
    await request(app)
      .post('/api/v1/skills')
      .set('Authorization', `Bearer ${token}`)
      .send({ name: 'Node.js' });

    // Switch theme & customize colors/sections
    const patchTheme = await request(app)
      .patch('/api/v1/portfolio/theme')
      .set('Authorization', `Bearer ${token}`)
      .send({
        themeSlug: 'developer',
        applyThemeDefaults: true,
        colors: { accent: '#22c55e' },
        sectionVisibility: { contact: false },
      });

    expect(patchTheme.status).toBe(200);
    expect(patchTheme.body.data.portfolio.themeSlug).toBe('developer');
    expect(patchTheme.body.data.portfolio.themeSettings.colors.accent).toBe('#22c55e');
    expect(patchTheme.body.data.portfolio.themeSettings.sectionVisibility.contact).toBe(false);

    // Every listed theme can be selected
    for (const theme of themesRes.body.data.themes) {
      const res = await request(app)
        .patch('/api/v1/portfolio/theme')
        .set('Authorization', `Bearer ${token}`)
        .send({ themeSlug: theme.slug, applyThemeDefaults: true });
      expect(res.status, theme.slug).toBe(200);
      expect(res.body.data.portfolio.themeSlug).toBe(theme.slug);
    }

    // Verify skill content is intact
    const skillsRes = await request(app)
      .get('/api/v1/skills')
      .set('Authorization', `Bearer ${token}`);
    expect(skillsRes.body.data.skills).toHaveLength(1);
  });

  it('creates a resume and exports a valid PDF buffer with ownership checks', async () => {
    const tokenA = await registerUser('resA@example.com', 'resa');
    const tokenB = await registerUser('resB@example.com', 'resb');

    await request(app)
      .post('/api/v1/experience')
      .set('Authorization', `Bearer ${tokenA}`)
      .send({
        company: 'TechCo',
        position: 'Lead Developer',
        startDate: '2021-01-01',
        isCurrent: true,
      });

    const createRes = await request(app)
      .post('/api/v1/resumes')
      .set('Authorization', `Bearer ${tokenA}`)
      .send({
        title: 'Engineering Resume 2026',
        template: 'modern',
        summary: 'Experienced full-stack engineer.',
      });

    expect(createRes.status).toBe(201);
    const resumeId = createRes.body.data.resume._id;

    // Export PDF
    const exportRes = await request(app)
      .post(`/api/v1/resumes/${resumeId}/export`)
      .set('Authorization', `Bearer ${tokenA}`)
      .buffer(true);

    expect(exportRes.status).toBe(200);
    expect(exportRes.headers['content-type']).toContain('application/pdf');
    expect(exportRes.body.slice(0, 4).toString()).toBe('%PDF');

    // User B cannot export User A's resume
    const forbiddenExport = await request(app)
      .post(`/api/v1/resumes/${resumeId}/export`)
      .set('Authorization', `Bearer ${tokenB}`);
    expect(forbiddenExport.status).toBe(404);
  });
});
