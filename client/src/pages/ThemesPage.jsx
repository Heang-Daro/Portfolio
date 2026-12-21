import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, Check, Eye, Loader2, Monitor, Save, Smartphone, X } from 'lucide-react';
import { portfolioService } from '../services/portfolioService.js';
import { profileService } from '../services/profileService.js';
import {
  educationService,
  experienceService,
  projectsService,
  skillsService,
} from '../services/portfolioBuilderService.js';
import { getApiErrorMessage } from '../services/api.js';
import { useToastStore } from '../stores/toastStore.js';
import { TemplateThumbnail } from '../components/TemplateThumbnail.jsx';
import { PortfolioRenderer } from '../components/PortfolioRenderer.jsx';

const FONT_OPTIONS = [
  'Inter',
  'Plus Jakarta Sans',
  'Playfair Display',
  'DM Sans',
  'JetBrains Mono',
  'Roboto',
  'Merriweather',
];

export function ThemesPage() {
  const [themes, setThemes] = useState([]);
  const [portfolio, setPortfolio] = useState(null);
  const [userContent, setUserContent] = useState(null);
  const [previewTheme, setPreviewTheme] = useState(null);
  const [previewDevice, setPreviewDevice] = useState('desktop');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { addToast } = useToastStore();

  useEffect(() => {
    Promise.all([
      portfolioService.listThemes(),
      portfolioService.getMe(),
      profileService.getMe(),
      educationService.list({ limit: 50 }),
      experienceService.list({ limit: 50 }),
      skillsService.list({ limit: 100 }),
      projectsService.list({ limit: 50 }),
    ])
      .then(([themeList, myPortfolio, profile, edu, exp, skills, proj]) => {
        setThemes(themeList);
        setPortfolio(myPortfolio);
        setUserContent({
          profile,
          education: edu.items,
          experience: exp.items,
          skills: skills.items,
          projects: proj.items.filter((p) => p.visibility !== 'private'),
        });
      })
      .catch((err) => addToast({ type: 'error', message: getApiErrorMessage(err) }))
      .finally(() => setLoading(false));
  }, [addToast]);

  async function selectTheme(theme) {
    setSaving(true);
    try {
      const updated = await portfolioService.updateTheme({
        themeSlug: theme.slug,
        applyThemeDefaults: true,
      });
      setPortfolio(updated);
      setPreviewTheme(null);
      addToast({ type: 'success', message: `Applied "${theme.name}" template` });
    } catch (err) {
      addToast({ type: 'error', message: getApiErrorMessage(err) });
    } finally {
      setSaving(false);
    }
  }

  function updateColor(key, value) {
    setPortfolio((prev) => ({
      ...prev,
      themeSettings: {
        ...prev.themeSettings,
        colors: { ...prev.themeSettings.colors, [key]: value },
      },
    }));
  }

  function updateTypography(key, value) {
    setPortfolio((prev) => ({
      ...prev,
      themeSettings: {
        ...prev.themeSettings,
        typography: { ...prev.themeSettings.typography, [key]: value },
      },
    }));
  }

  function toggleSection(sectionKey) {
    setPortfolio((prev) => ({
      ...prev,
      themeSettings: {
        ...prev.themeSettings,
        sectionVisibility: {
          ...prev.themeSettings.sectionVisibility,
          [sectionKey]: !prev.themeSettings.sectionVisibility?.[sectionKey],
        },
      },
    }));
  }

  function moveSection(index, direction) {
    const order = [...(portfolio?.themeSettings?.sectionOrder || [])];
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= order.length) return;
    [order[index], order[targetIndex]] = [order[targetIndex], order[index]];
    setPortfolio((prev) => ({
      ...prev,
      themeSettings: { ...prev.themeSettings, sectionOrder: order },
    }));
  }

  async function saveCustomizations() {
    setSaving(true);
    try {
      const updated = await portfolioService.updateTheme({
        colors: portfolio.themeSettings.colors,
        typography: portfolio.themeSettings.typography,
        sectionOrder: portfolio.themeSettings.sectionOrder,
        sectionVisibility: portfolio.themeSettings.sectionVisibility,
      });
      setPortfolio(updated);
      addToast({ type: 'success', message: 'Theme customization saved' });
    } catch (err) {
      addToast({ type: 'error', message: getApiErrorMessage(err) });
    } finally {
      setSaving(false);
    }
  }

  if (loading || !portfolio) {
    return (
      <div className="py-16 flex justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-indigo-500" />
      </div>
    );
  }

  const previewPortfolioConfig = previewTheme
    ? {
        ...portfolio,
        themeSlug: previewTheme.slug,
        themeSettings: {
          ...portfolio.themeSettings,
          colors: previewTheme.defaultColors,
          typography: previewTheme.defaultTypography,
        },
      }
    : null;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Portfolio Templates & Layout</h1>
        <p className="text-sm text-slate-400">
          Choose a portfolio style below. Switching templates never deletes or alters your content.
        </p>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {themes.map((theme) => {
          const isSelected = portfolio.themeSlug === theme.slug;
          return (
            <div
              key={theme.slug}
              className={`rounded-2xl border p-4 flex flex-col justify-between gap-4 transition-all ${
                isSelected
                  ? 'border-indigo-500 bg-indigo-950/25 ring-1 ring-indigo-500'
                  : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
              }`}
            >
              <div className="space-y-3">
                <TemplateThumbnail theme={theme} />

                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-base font-semibold text-white">{theme.name}</h2>
                      <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                        {theme.category || 'General'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">{theme.description}</p>
                  </div>
                  {isSelected && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-300 bg-indigo-500/15 px-2.5 py-1 rounded-full shrink-0">
                      <Check className="h-3.5 w-3.5" /> Active
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-slate-800/80">
                <button
                  type="button"
                  onClick={() => {
                    setPreviewDevice('desktop');
                    setPreviewTheme(theme);
                  }}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-700 hover:border-slate-500 text-xs font-medium text-slate-200 transition-colors"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Preview
                </button>
                <button
                  type="button"
                  disabled={saving || isSelected}
                  onClick={() => selectTheme(theme)}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-colors ${
                    isSelected
                      ? 'bg-slate-800 text-slate-400 cursor-default'
                      : 'bg-indigo-600 hover:bg-indigo-500 text-white'
                  }`}
                >
                  {isSelected ? 'Currently Selected' : 'Use this template'}
                </button>
              </div>
            </div>
          );
        })}
      </section>

      <section className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 space-y-6">
        <h2 className="text-lg font-semibold text-white">Colors & Typography</h2>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          {['primary', 'background', 'surface', 'text', 'accent'].map((colorKey) => (
            <div key={colorKey}>
              <label className="block text-xs font-medium text-slate-300 capitalize mb-1.5">
                {colorKey}
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={portfolio.themeSettings?.colors?.[colorKey] || '#000000'}
                  onChange={(e) => updateColor(colorKey, e.target.value)}
                  className="h-9 w-12 rounded border border-slate-700 bg-slate-950 cursor-pointer"
                />
                <span className="text-xs font-mono text-slate-400">
                  {portfolio.themeSettings?.colors?.[colorKey]}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Heading Font</label>
            <select
              value={portfolio.themeSettings?.typography?.headingFont || 'Inter'}
              onChange={(e) => updateTypography('headingFont', e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            >
              {FONT_OPTIONS.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Body Font</label>
            <select
              value={portfolio.themeSettings?.typography?.bodyFont || 'Inter'}
              onChange={(e) => updateTypography('bodyFont', e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            >
              {FONT_OPTIONS.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 space-y-4">
        <h2 className="text-lg font-semibold text-white">Section Order & Visibility</h2>
        <div className="space-y-2">
          {(portfolio.themeSettings?.sectionOrder || []).map((sec, idx) => (
            <div
              key={sec}
              className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-950 px-4 py-3"
            >
              <label className="inline-flex items-center gap-3 text-sm font-medium text-white capitalize">
                <input
                  type="checkbox"
                  checked={portfolio.themeSettings?.sectionVisibility?.[sec] !== false}
                  onChange={() => toggleSection(sec)}
                  className="rounded border-slate-700"
                />
                {sec}
              </label>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => moveSection(idx, -1)}
                  className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-slate-800"
                  aria-label={`Move ${sec} up`}
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => moveSection(idx, 1)}
                  className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-slate-800"
                  aria-label={`Move ${sec} down`}
                >
                  <ArrowDown className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="button"
            disabled={saving}
            onClick={saveCustomizations}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-sm font-medium text-white"
          >
            {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            Save theme settings
          </button>
        </div>
      </section>

      {previewTheme && userContent && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex flex-col">
          <div className="h-16 border-b border-slate-800 bg-slate-950 px-4 sm:px-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <h2 className="font-semibold text-white truncate">{previewTheme.name} Preview</h2>
              <span className="hidden sm:inline-block text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
                {previewTheme.category}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <div className="inline-flex rounded-lg border border-slate-800 bg-slate-900 p-0.5">
                <button
                  type="button"
                  onClick={() => setPreviewDevice('desktop')}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium ${
                    previewDevice === 'desktop' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Monitor className="h-3.5 w-3.5" /> Desktop
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewDevice('mobile')}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium ${
                    previewDevice === 'mobile' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5" /> Mobile
                </button>
              </div>

              <button
                type="button"
                disabled={saving}
                onClick={() => selectTheme(previewTheme)}
                className="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white"
              >
                Use this template
              </button>
              <button
                type="button"
                onClick={() => setPreviewTheme(null)}
                className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
                aria-label="Close preview"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 sm:p-6 flex justify-center">
            <div
              className={`transition-all duration-300 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl h-fit ${
                previewDevice === 'mobile' ? 'w-[375px]' : 'w-full max-w-5xl'
              }`}
            >
              <PortfolioRenderer
                profile={userContent.profile}
                portfolio={previewPortfolioConfig}
                education={userContent.education}
                experience={userContent.experience}
                skills={userContent.skills}
                projects={userContent.projects}
                disableReveal
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
