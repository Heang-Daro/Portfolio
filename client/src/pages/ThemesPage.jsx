import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, Check, Loader2, Palette, Save } from 'lucide-react';
import { portfolioService } from '../services/portfolioService.js';
import { getApiErrorMessage } from '../services/api.js';
import { useToastStore } from '../stores/toastStore.js';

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
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { addToast } = useToastStore();

  useEffect(() => {
    Promise.all([portfolioService.listThemes(), portfolioService.getMe()])
      .then(([themeList, myPortfolio]) => {
        setThemes(themeList);
        setPortfolio(myPortfolio);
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
      addToast({ type: 'success', message: `Switched to ${theme.name} theme` });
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

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Themes & Layout</h1>
        <p className="text-sm text-slate-400">
          Switch themes freely without modifying your content. Customize colors, fonts, and section order.
        </p>
      </div>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {themes.map((theme) => {
          const isSelected = portfolio.themeSlug === theme.slug;
          return (
            <button
              key={theme.slug}
              type="button"
              disabled={saving}
              onClick={() => selectTheme(theme)}
              className={`text-left rounded-xl border p-5 transition-all ${
                isSelected
                  ? 'border-indigo-500 bg-indigo-950/30 ring-1 ring-indigo-500'
                  : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <Palette className="h-5 w-5 text-indigo-400" />
                {isSelected && (
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-indigo-300">
                    <Check className="h-3.5 w-3.5" /> Active
                  </span>
                )}
              </div>
              <h2 className="font-semibold text-white">{theme.name}</h2>
              <p className="text-xs text-slate-400 mt-1">{theme.description}</p>
              <div className="flex items-center gap-1.5 mt-4">
                {Object.values(theme.defaultColors || {}).map((hex, i) => (
                  <span
                    key={i}
                    className="h-4 w-4 rounded-full border border-white/20"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
            </button>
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
    </div>
  );
}
