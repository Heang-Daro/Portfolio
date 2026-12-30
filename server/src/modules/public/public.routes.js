import { Router } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { env } from '../../config/env.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { generatePortfolioOgPng } from '../../utils/ogImage.js';
import { sendSuccess } from '../../utils/ApiResponse.js';
import { ApiError } from '../../utils/ApiError.js';
import { validate } from '../../middleware/validate.js';
import { analyticsLimiter, contactLimiter } from '../../middleware/rateLimiters.js';
import { UserProfile } from '../profile/profile.model.js';
import { Portfolio } from '../portfolio/portfolio.model.js';
import { Education } from '../education/education.model.js';
import { Experience } from '../experience/experience.model.js';
import { Skill } from '../skills/skill.model.js';
import { Certificate } from '../certificates/certificate.model.js';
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

    const [education, experience, skills, certificates, projects] = await Promise.all([
      Education.find({ user: profile.user }).sort({ startDate: -1 }),
      Experience.find({ user: profile.user }).sort({ startDate: -1 }),
      Skill.find({ user: profile.user }).sort({ displayOrder: 1, createdAt: 1 }),
      Certificate.find({ user: profile.user }).sort({ issueDate: -1 }),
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
        certificates: certificates.map((c) => c.toJSON()),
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

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_OG_IMAGE_PATH = path.resolve(__dirname, '../../assets/og-default.png');

const CRAWLER_UA_RE =
  /TelegramBot|facebookexternalhit|Facebot|Twitterbot|Discordbot|Slackbot|WhatsApp|LinkedInBot|Googlebot|Applebot|Embedly|Pinterest|vkShare|SkypeUriPreview|curl|Wget/i;

function escapeHtml(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sendDefaultOgImage(res) {
  res.setHeader('Cache-Control', 'public, max-age=300');
  if (fs.existsSync(DEFAULT_OG_IMAGE_PATH)) {
    return res.sendFile(DEFAULT_OG_IMAGE_PATH);
  }
  return res.status(404).end();
}

router.get(
  '/portfolio/:username/og-image',
  asyncHandler(async (req, res) => {
    const username = String(req.params.username || '').toLowerCase().replace(/^@/, '');
    const profile = await UserProfile.findOne({ username });

    if (!profile || !profile.isPublic) {
      return sendDefaultOgImage(res);
    }

    const portfolio = await Portfolio.findOne({ user: profile.user });
    if (!portfolio || portfolio.status === 'draft') {
      return sendDefaultOgImage(res);
    }

    const [projectCount, skillCount, certCount] = await Promise.all([
      Project.countDocuments({ user: profile.user, visibility: 'public' }),
      Skill.countDocuments({ user: profile.user }),
      Certificate.countDocuments({ user: profile.user }),
    ]);

    const png = await generatePortfolioOgPng({
      fullName: profile.fullName,
      username: profile.username,
      professionalTitle: profile.professionalTitle,
      profilePhotoUrl: profile.profilePhotoUrl,
      projectCount,
      skillCount,
      certCount,
    });

    res.setHeader('Content-Type', 'image/png');
    res.setHeader('Cache-Control', 'public, max-age=300');
    return res.send(png);
  }),
);

export const publicShareMetaHandler = asyncHandler(async (req, res) => {
  const username = String(req.params.username || '').toLowerCase().replace(/^@/, '');
  const primaryClientOrigin = env.CLIENT_URL.split(',')[0].trim().replace(/\/+$/, '');
  const targetUrl = `${primaryClientOrigin}/@${encodeURIComponent(username)}`;
  const userAgent = req.headers['user-agent'] || '';

  if (!CRAWLER_UA_RE.test(userAgent)) {
    return res.redirect(302, targetUrl);
  }

  const profile = await UserProfile.findOne({ username });
  const portfolio = profile ? await Portfolio.findOne({ user: profile.user }) : null;
  const isVisible = Boolean(profile && profile.isPublic && portfolio && portfolio.status !== 'draft');

  const proto = req.headers['x-forwarded-proto'] || req.protocol || 'https';
  const host = req.get('host');
  const apiOrigin = `${proto}://${host}`;

  const title = isVisible
    ? portfolio.seo?.title ||
      `${profile.fullName}${profile.professionalTitle ? ` — ${profile.professionalTitle}` : ' — PortfolioHub'}`
    : 'PortfolioHub — Build, Customize & Share Your Portfolio';

  const description = isVisible
    ? portfolio.seo?.description ||
      profile.bio ||
      `Explore ${profile.fullName}'s projects, skills, and experience on PortfolioHub.`
    : 'Build, customize, and share your developer or designer portfolio on PortfolioHub.';

  const versionTag = isVisible && profile.updatedAt ? new Date(profile.updatedAt).getTime() : 1;
  const imageUrl = isVisible
    ? `${apiOrigin}/api/v1/public/portfolio/${encodeURIComponent(username)}/og-image?v=2-${versionTag}`
    : `${primaryClientOrigin}/og-default.png`;

  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <meta property="og:type" content="profile" />
    <meta property="og:site_name" content="PortfolioHub" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:image" content="${escapeHtml(imageUrl)}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:url" content="${escapeHtml(targetUrl)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="twitter:image" content="${escapeHtml(imageUrl)}" />
  </head>
  <body>
    <p><a href="${escapeHtml(targetUrl)}">${escapeHtml(title)}</a></p>
  </body>
</html>`;

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  return res.status(200).send(html);
});
