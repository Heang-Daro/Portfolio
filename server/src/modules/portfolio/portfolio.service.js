import { Portfolio } from './portfolio.model.js';
import { BUILT_IN_THEMES } from '../themes/themes.service.js';

export async function getOrCreatePortfolio(userId) {
  let portfolio = await Portfolio.findOne({ user: userId });
  if (!portfolio) {
    portfolio = await Portfolio.create({ user: userId });
  }
  return portfolio;
}

export async function getMyPortfolio(userId) {
  const portfolio = await getOrCreatePortfolio(userId);
  return portfolio.toJSON();
}

export async function updateMyPortfolio(userId, updates) {
  const portfolio = await getOrCreatePortfolio(userId);

  if (updates.status) {
    portfolio.status = updates.status;
    if (updates.status === 'published' && !portfolio.publishedAt) {
      portfolio.publishedAt = new Date();
    }
  }

  if (updates.seo) {
    portfolio.seo = {
      ...portfolio.seo?.toObject?.(),
      ...updates.seo,
    };
  }

  await portfolio.save();
  return portfolio.toJSON();
}

export async function updatePortfolioTheme(userId, updates) {
  const portfolio = await getOrCreatePortfolio(userId);

  if (updates.themeSlug) {
    portfolio.themeSlug = updates.themeSlug;
    if (updates.applyThemeDefaults) {
      const themePreset = BUILT_IN_THEMES.find((t) => t.slug === updates.themeSlug);
      if (themePreset) {
        portfolio.themeSettings.colors = { ...themePreset.defaultColors };
        portfolio.themeSettings.typography = { ...themePreset.defaultTypography };
      }
    }
  }

  if (updates.colors) {
    portfolio.themeSettings.colors = {
      ...portfolio.themeSettings.colors?.toObject?.(),
      ...updates.colors,
    };
  }

  if (updates.typography) {
    portfolio.themeSettings.typography = {
      ...portfolio.themeSettings.typography?.toObject?.(),
      ...updates.typography,
    };
  }

  if (updates.sectionOrder) {
    portfolio.themeSettings.sectionOrder = [...new Set(updates.sectionOrder)];
  }

  if (updates.sectionVisibility) {
    portfolio.themeSettings.sectionVisibility = {
      ...portfolio.themeSettings.sectionVisibility?.toObject?.(),
      ...updates.sectionVisibility,
    };
  }

  await portfolio.save();
  return portfolio.toJSON();
}

export async function publishPortfolio(userId, visibility = 'published') {
  const portfolio = await getOrCreatePortfolio(userId);
  portfolio.status = visibility === 'unlisted' ? 'unlisted' : 'published';
  if (!portfolio.publishedAt) {
    portfolio.publishedAt = new Date();
  }
  await portfolio.save();
  return portfolio.toJSON();
}

export async function unpublishPortfolio(userId) {
  const portfolio = await getOrCreatePortfolio(userId);
  portfolio.status = 'draft';
  await portfolio.save();
  return portfolio.toJSON();
}
