import { Router } from 'express';
import healthRoutes from './health.routes.js';
import authRoutes from '../modules/auth/auth.routes.js';
import profileRoutes from '../modules/profile/profile.routes.js';
import educationRoutes from '../modules/education/education.routes.js';
import experienceRoutes from '../modules/experience/experience.routes.js';
import skillsRoutes from '../modules/skills/skills.routes.js';
import certificatesRoutes from '../modules/certificates/certificate.routes.js';
import projectsRoutes from '../modules/projects/projects.routes.js';
import portfolioRoutes from '../modules/portfolio/portfolio.routes.js';
import themesRoutes from '../modules/themes/themes.routes.js';
import resumesRoutes from '../modules/resumes/resumes.routes.js';
import analyticsRoutes from '../modules/analytics/analytics.routes.js';
import contactRoutes from '../modules/contact/contact.routes.js';
import publicRoutes from '../modules/public/public.routes.js';

const router = Router();

router.use('/health', healthRoutes);
router.use('/auth', authRoutes);
router.use('/profile', profileRoutes);
router.use('/education', educationRoutes);
router.use('/experience', experienceRoutes);
router.use('/skills', skillsRoutes);
router.use('/certificates', certificatesRoutes);
router.use('/projects', projectsRoutes);
router.use('/portfolio', portfolioRoutes);
router.use('/themes', themesRoutes);
router.use('/resumes', resumesRoutes);
router.use('/analytics', analyticsRoutes);
router.use('/contact', contactRoutes);
router.use('/public', publicRoutes);

export default router;
