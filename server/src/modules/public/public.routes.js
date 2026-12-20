import { Router } from 'express';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { sendSuccess } from '../../utils/ApiResponse.js';
import { ApiError } from '../../utils/ApiError.js';
import { validate } from '../../middleware/validate.js';
import { analyticsLimiter, contactLimiter } from '../../middleware/rateLimiters.js';
import { UserProfile } from '../profile/profile.model.js';
import { Portfolio } from '../portfolio/portfolio.model.js';
import { Education } from '../education/education.model.js';
import { Experience } from '../experience/experience.model.js';
import { Skill } from '../skills/skill.model.js';
import { Project } from '../projects/project.model.js';
import { recordViewEvent } from '../analytics/analytics.service.js';
import { submitPublicContactMessage } from '../contact/contact.service.js';
import { sendContactMessageSchema } from '../contact/contact.validation.js';

const router = Router();

function sanitizePublicProfile(profile) {
  return {
    fullName: profile.fullName,
    username: profile.username,
    profilePhotoUrl: profile.profilePhotoUrl,
    professionalTitle: profile.professionalTitle,
    bio: profile.bio,
    location: profile.location,
    publicEmail: profile.emailVisible ? profile.publicEmail : '',
    emailVisible: profile.emailVisible,
    phone: profile.phoneVisible ? profile.phone : '',
    phoneVisible: profile.phoneVisible,
    website: profile.website,
    socialLinks: profile.socialLinks,
    languages: profile.languages,
  };
}

router.get(
  '/portfolio/:username',
  analyticsLimiter,
  asyncHandler(async (req, res) => {
    const username = String(req.params.username || '').toLowerCase().replace(/^@/, '');
    const profile = await UserProfile.findOne({ username });

    if (!profile || !profile.isPublic) {
      throw new ApiError(404, 'Portfolio not found');
    }

    const portfolio = await Portfolio.findOne({ user: profile.user });
    if (!portfolio || portfolio.status === 'draft') {
      throw new ApiError(404, 'Portfolio is not published');
    }

    const [education, experience, skills, projects] = await Promise.all([
      Education.find({ user: profile.user }).sort({ startDate: -1 }),
      Experience.find({ user: profile.user }).sort({ startDate: -1 }),
      Skill.find({ user: profile.user }).sort({ displayOrder: 1, createdAt: 1 }),
      Project.find({ user: profile.user, visibility: 'public' }).sort({ isFeatured: -1, createdAt: -1 }),
    ]);

    await recordViewEvent({
      portfolioOwnerId: profile.user,
      eventType: 'portfolio_view',
      ip: req.ip,
      userAgent: req.headers['user-agent'] || '',
      referrerHeader: req.headers.referer || '',
      countryHeader: req.headers['cf-ipcountry'] || req.headers['x-country-code'] || '',
    });

    sendSuccess(res, {
      message: 'Public portfolio fetched',
      data: {
        profile: sanitizePublicProfile(profile),
        portfolio: {
          status: portfolio.status,
          themeSlug: portfolio.themeSlug,
          themeSettings: portfolio.themeSettings,
          seo: portfolio.seo,
          publishedAt: portfolio.publishedAt,
        },
        education: education.map((e) => e.toJSON()),
        experience: experience.map((e) => e.toJSON()),
        skills: skills.map((s) => s.toJSON()),
        projects: projects.map((p) => p.toJSON()),
      },
    });
  }),
);

router.post(
  '/analytics/project/:username/:projectId',
  analyticsLimiter,
  asyncHandler(async (req, res) => {
    const username = String(req.params.username || '').toLowerCase().replace(/^@/, '');
    const profile = await UserProfile.findOne({ username });
    if (!profile) {
      throw new ApiError(404, 'Portfolio not found');
    }

    const project = await Project.findOne({
      _id: req.params.projectId,
      user: profile.user,
      visibility: { $in: ['public', 'unlisted'] },
    });
    if (!project) {
      throw new ApiError(404, 'Project not found');
    }

    const result = await recordViewEvent({
      portfolioOwnerId: profile.user,
      projectId: project._id,
      eventType: 'project_view',
      ip: req.ip,
      userAgent: req.headers['user-agent'] || '',
      referrerHeader: req.headers.referer || '',
      countryHeader: req.headers['cf-ipcountry'] || req.headers['x-country-code'] || '',
    });

    sendSuccess(res, { message: 'Project view tracked', data: result });
  }),
);

router.post(
  '/contact/:username',
  contactLimiter,
  validate({ body: sendContactMessageSchema }),
  asyncHandler(async (req, res) => {
    const username = String(req.params.username || '').toLowerCase().replace(/^@/, '');
    const result = await submitPublicContactMessage(username, req.body);
    sendSuccess(res, {
      statusCode: 201,
      message: 'Message sent successfully',
      data: result,
    });
  }),
);

export default router;
