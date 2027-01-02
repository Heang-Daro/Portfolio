import { ArrowDown, ArrowUp, RotateCcw, Save } from 'lucide-react';
import { Button, Card } from './ui/index.js';

const FONT_OPTIONS = [
  'Inter',
  'Plus Jakarta Sans',
  'Playfair Display',
  'DM Sans',
  'JetBrains Mono',
  'Roboto',
  'Merriweather',
  'Kantumruy Pro',
  'Moul',
  'Battambang',
  'Noto Serif Khmer',
];

export function ThemeCustomizerPanel({
  portfolio,
  activeTheme,
  saving,
  onColorChange,
  onTypographyChange,
  onToggleSection,
  onMoveSection,
  onResetDefaults,
  onSave,
}) {
  const colors = portfolio.themeSettings?.colors || {};
  const typography = portfolio.themeSettings?.typography || {};
  const sectionOrder = portfolio.themeSettings?.sectionOrder || [];
  const sectionVisibility = portfolio.themeSettings?.sectionVisibility || {};

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <Card className="lg:col-span-7 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-semibold text-white">Colors & Typography</h2>
            <p className="text-xs text-slate-400">Fine-tune palette tokens and fonts for your active template.</p>
          </div>
          {activeTheme && (
            <Button variant="ghost" size="sm" onClick={onResetDefaults} disabled={saving}>
              <RotateCcw className="h-3.5 w-3.5" />
              Reset defaults
            </Button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {['primary', 'background', 'surface', 'text', 'accent'].map((colorKey) => (
            <div key={colorKey} className="rounded-xl border border-slate-800 bg-slate-950/70 p-3 space-y-2">
              <label htmlFor={`color-${colorKey}`} className="block text-xs font-medium text-slate-300 capitalize">
                {colorKey}
              </label>
              <div className="flex items-center gap-2">
                <input
                  id={`color-${colorKey}`}
                  type="color"
                  value={colors[colorKey] || '#000000'}
                  onChange={(e) => onColorChange(colorKey, e.target.value)}
                  className="h-8 w-10 rounded border border-slate-700 bg-slate-950 cursor-pointer shrink-0"
                />
                <span className="text-[11px] font-mono text-slate-400 truncate">
                  {colors[colorKey]}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="heading-font" className="block text-xs font-medium text-slate-300">
              Heading Font
            </label>
            <select
              id="heading-font"
              value={typography.headingFont || 'Inter'}
              onChange={(e) => onTypographyChange('headingFont', e.target.value)}
              className="ph-input"
            >
              {FONT_OPTIONS.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="body-font" className="block text-xs font-medium text-slate-300">
              Body Font
            </label>
            <select
              id="body-font"
              value={typography.bodyFont || 'Inter'}
              onChange={(e) => onTypographyChange('bodyFont', e.target.value)}
              className="ph-input"
            >
              {FONT_OPTIONS.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      <Card className="lg:col-span-5 flex flex-col justify-between gap-5">
        <div className="space-y-4">
          <div>
            <h2 className="text-lg font-semibold text-white">Section Order & Visibility</h2>
            <p className="text-xs text-slate-400">Toggle sections or reorder how they appear publicly.</p>
          </div>
          <div className="space-y-2">
            {sectionOrder.map((sec, idx) => (
              <div
                key={sec}
                className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/70 px-3.5 py-2.5"
              >
                <label className="inline-flex items-center gap-3 text-sm font-medium text-white capitalize cursor-pointer">
                  <input
                    type="checkbox"
                    checked={sectionVisibility[sec] !== false}
                    onChange={() => onToggleSection(sec)}
                    className="rounded border-slate-700 accent-indigo-500 h-4 w-4"
                  />
                  {sec}
                </label>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => onMoveSection(idx, -1)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 disabled:opacity-30"
                    aria-label={`Move ${sec} up`}
                  >
                    <ArrowUp className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === sectionOrder.length - 1}
                    onClick={() => onMoveSection(idx, 1)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 disabled:opacity-30"
                    aria-label={`Move ${sec} down`}
                  >
                    <ArrowDown className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-end pt-2 border-t border-slate-800/80">
          <Button loading={saving} onClick={onSave}>
            <Save className="h-4 w-4" />
            Save customization
          </Button>
        </div>
      </Card>
    </div>
  );
}
