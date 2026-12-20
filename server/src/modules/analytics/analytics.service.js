import mongoose from 'mongoose';
import { hashToken } from '../../utils/crypto.js';
import { PortfolioView } from './portfolioView.model.js';

function parseDeviceCategory(ua = '') {
  const lower = ua.toLowerCase();
  if (/bot|crawl|spider|slurp/.test(lower)) return 'bot';
  if (/ipad|tablet/.test(lower)) return 'tablet';
  if (/mobile|android|iphone/.test(lower)) return 'mobile';
  if (lower.length > 0) return 'desktop';
  return 'unknown';
}

function parseBrowserCategory(ua = '') {
  if (/edg\//i.test(ua)) return 'Edge';
  if (/chrome\//i.test(ua) && !/edg\//i.test(ua)) return 'Chrome';
  if (/firefox\//i.test(ua)) return 'Firefox';
  if (/safari\//i.test(ua) && !/chrome\//i.test(ua)) return 'Safari';
  return 'Other';
}

function parseReferrerHost(referrerHeader = '') {
  if (!referrerHeader) return 'Direct';
  try {
    const url = new URL(referrerHeader);
    return url.hostname || 'Direct';
  } catch {
    return 'Direct';
  }
}

export async function recordViewEvent({
  portfolioOwnerId,
  projectId = null,
  eventType = 'portfolio_view',
  ip = '',
  userAgent = '',
  referrerHeader = '',
  countryHeader = '',
}) {
  const dateBucket = new Date().toISOString().slice(0, 10);
  const visitorHash = hashToken(`${ip}:${userAgent}:${dateBucket}`).slice(0, 32);

  // Deduplicate same visitor + event + project within the same day
  const existing = await PortfolioView.exists({
    portfolioOwner: portfolioOwnerId,
    visitorHash,
    eventType,
    project: projectId || null,
    dateBucket,
  });

  if (existing) {
    return { recorded: false, deduplicated: true };
  }

  await PortfolioView.create({
    portfolioOwner: portfolioOwnerId,
    project: projectId || null,
    eventType,
    visitorHash,
    referrer: parseReferrerHost(referrerHeader),
    deviceCategory: parseDeviceCategory(userAgent),
    browserCategory: parseBrowserCategory(userAgent),
    country: countryHeader || 'Unknown',
    dateBucket,
  });

  return { recorded: true, deduplicated: false };
}

export async function getAnalyticsOverview(userId) {
  const ownerId = new mongoose.Types.ObjectId(userId);

  const [totalViews, uniqueVisitorsList, trafficByDate, topReferrers] = await Promise.all([
    PortfolioView.countDocuments({ portfolioOwner: ownerId, eventType: 'portfolio_view' }),
    PortfolioView.distinct('visitorHash', { portfolioOwner: ownerId, eventType: 'portfolio_view' }),
    PortfolioView.aggregate([
      { $match: { portfolioOwner: ownerId, eventType: 'portfolio_view' } },
      { $group: { _id: '$dateBucket', views: { $sum: 1 }, uniqueVisitors: { $addToSet: '$visitorHash' } } },
      { $project: { _id: 0, date: '$_id', views: 1, uniqueVisitors: { $size: '$uniqueVisitors' } } },
      { $sort: { date: -1 } },
      { $limit: 30 },
    ]),
    PortfolioView.aggregate([
      { $match: { portfolioOwner: ownerId, eventType: 'portfolio_view' } },
      { $group: { _id: '$referrer', count: { $sum: 1 } } },
      { $project: { _id: 0, referrer: '$_id', count: 1 } },
      { $sort: { count: -1 } },
      { $limit: 10 },
    ]),
  ]);

  return {
    totalViews,
    uniqueVisitors: uniqueVisitorsList.length,
    trafficByDate: trafficByDate.reverse(),
    topReferrers,
  };
}

export async function getVisitorBreakdown(userId) {
  const ownerId = new mongoose.Types.ObjectId(userId);

  const [devices, browsers, countries] = await Promise.all([
    PortfolioView.aggregate([
      { $match: { portfolioOwner: ownerId, eventType: 'portfolio_view' } },
      { $group: { _id: '$deviceCategory', count: { $sum: 1 } } },
      { $project: { _id: 0, device: '$_id', count: 1 } },
      { $sort: { count: -1 } },
    ]),
    PortfolioView.aggregate([
      { $match: { portfolioOwner: ownerId, eventType: 'portfolio_view' } },
      { $group: { _id: '$browserCategory', count: { $sum: 1 } } },
      { $project: { _id: 0, browser: '$_id', count: 1 } },
      { $sort: { count: -1 } },
    ]),
    PortfolioView.aggregate([
      { $match: { portfolioOwner: ownerId, eventType: 'portfolio_view' } },
      { $group: { _id: '$country', count: { $sum: 1 } } },
      { $project: { _id: 0, country: '$_id', count: 1 } },
      { $sort: { count: -1 } },
      { $limit: 15 },
    ]),
  ]);

  return { devices, browsers, countries };
}

export async function getProjectAnalytics(userId) {
  const ownerId = new mongoose.Types.ObjectId(userId);

  const projectViews = await PortfolioView.aggregate([
    { $match: { portfolioOwner: ownerId, eventType: 'project_view', project: { $ne: null } } },
    { $group: { _id: '$project', views: { $sum: 1 } } },
    {
      $lookup: {
        from: 'projects',
        localField: '_id',
        foreignField: '_id',
        as: 'projectInfo',
      },
    },
    { $unwind: { path: '$projectInfo', preserveNullAndEmptyArrays: true } },
    {
      $project: {
        _id: 0,
        projectId: '$_id',
        title: { $ifNull: ['$projectInfo.title', 'Deleted Project'] },
        slug: { $ifNull: ['$projectInfo.slug', ''] },
        views: 1,
      },
    },
    { $sort: { views: -1 } },
  ]);

  return projectViews;
}
