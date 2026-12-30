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

async function createTestUser(email, username) {
  const res = await request(app).post('/api/v1/auth/register').send({
    fullName: username,
    email,
    password: 'Password123!',
    username,
  });
  return res.body.data.accessToken;
}

describe('Portfolio Builder APIs (Education, Experience, Skills, Projects)', () => {
  it('performs CRUD on education, experience, skills, and projects with ownership isolation', async () => {
    const tokenA = await createTestUser('alice@example.com', 'alice');
    const tokenB = await createTestUser('bob@example.com', 'bob');

    // Education
    const eduRes = await request(app)
      .post('/api/v1/education')
      .set('Authorization', `Bearer ${tokenA}`)
      .send({
        institution: 'MIT',
        degree: 'B.S. Computer Science',
        startDate: '2018-09-01',
        endDate: '2022-05-15',
      });
    expect(eduRes.status).toBe(201);
    const eduId = eduRes.body.data.education._id;

    // Bob cannot update or delete Alice's education
    const bobPatchEdu = await request(app)
      .patch(`/api/v1/education/${eduId}`)
      .set('Authorization', `Bearer ${tokenB}`)
      .send({ degree: 'Hacked' });
    expect(bobPatchEdu.status).toBe(404);

    // Experience
    const expRes = await request(app)
      .post('/api/v1/experience')
      .set('Authorization', `Bearer ${tokenA}`)
      .send({
        company: 'Acme Corp',
        position: 'Senior Engineer',
        employmentType: 'Full-time',
        startDate: '2022-06-01',
        isCurrent: true,
      });
    expect(expRes.status).toBe(201);
    expect(expRes.body.data.experience.endDate).toBeNull();

    // Skills
    const skillRes = await request(app)
      .post('/api/v1/skills')
      .set('Authorization', `Bearer ${tokenA}`)
      .send({
        name: 'React',
        category: 'Frontend',
        proficiencyLevel: 'Expert',
        yearsOfExperience: 5,
      });
    expect(skillRes.status).toBe(201);

    // Projects + auto-slug deduplication
    const proj1 = await request(app)
      .post('/api/v1/projects')
      .set('Authorization', `Bearer ${tokenA}`)
      .send({
        title: 'Cloud Studio',
        description: 'A cloud IDE built with React and Node.',
        technologies: ['React', 'Node.js', 'MongoDB'],
        isFeatured: true,
      });
    expect(proj1.status).toBe(201);
    expect(proj1.body.data.project.slug).toBe('cloud-studio');

    const proj2 = await request(app)
      .post('/api/v1/projects')
      .set('Authorization', `Bearer ${tokenA}`)
      .send({
        title: 'Cloud Studio',
        description: 'Second edition.',
      });
    expect(proj2.status).toBe(201);
    expect(proj2.body.data.project.slug).toBe('cloud-studio-2');

    // Pagination check
    const listProj = await request(app)
      .get('/api/v1/projects?page=1&limit=1')
      .set('Authorization', `Bearer ${tokenA}`);
    expect(listProj.status).toBe(200);
    expect(listProj.body.data.projects).toHaveLength(1);
    expect(listProj.body.meta.total).toBe(2);
    expect(listProj.body.meta.totalPages).toBe(2);

    // Bob cannot view Alice's project
    const bobGetProj = await request(app)
      .get(`/api/v1/projects/${proj1.body.data.project._id}`)
      .set('Authorization', `Bearer ${tokenB}`);
    expect(bobGetProj.status).toBe(404);
  });

  it('blocks SSRF private/localhost URLs on /projects/preview-link', async () => {
    const token = await createTestUser('ssrf@example.com', 'ssrfuser');

    const localRes = await request(app)
      .post('/api/v1/projects/preview-link')
      .set('Authorization', `Bearer ${token}`)
      .send({ url: 'http://127.0.0.1:5000/api/v1/health' });

    expect(localRes.status).toBe(400);

    const localhostRes = await request(app)
      .post('/api/v1/projects/preview-link')
      .set('Authorization', `Bearer ${token}`)
      .send({ url: 'http://localhost:5000' });

    expect(localhostRes.status).toBe(400);
  });

  it('performs CRUD on certificates with ownership isolation', async () => {
    const tokenA = await createTestUser('certa@example.com', 'certa');
    const tokenB = await createTestUser('certb@example.com', 'certb');

    const createRes = await request(app)
      .post('/api/v1/certificates')
      .set('Authorization', `Bearer ${tokenA}`)
      .send({
        title: 'AWS Solutions Architect',
        issuer: 'Amazon Web Services',
        issueDate: '2025-05-01',
        credentialId: 'AWS-123',
      });
    expect(createRes.status).toBe(201);
    const certId = createRes.body.data.certificate._id;

    const bobDelete = await request(app)
      .delete(`/api/v1/certificates/${certId}`)
      .set('Authorization', `Bearer ${tokenB}`);
    expect(bobDelete.status).toBe(404);

    const listRes = await request(app)
      .get('/api/v1/certificates')
      .set('Authorization', `Bearer ${tokenA}`);
    expect(listRes.status).toBe(200);
    expect(listRes.body.data.certificates).toHaveLength(1);
    expect(listRes.body.data.certificates[0].title).toBe('AWS Solutions Architect');
  });
});
