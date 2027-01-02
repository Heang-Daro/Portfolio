import { useEffect, useState } from 'react';
import { Monitor, Smartphone, Sparkles, Tablet, User, X } from 'lucide-react';
import { PortfolioRenderer } from './PortfolioRenderer.jsx';
import { Badge, Button } from './ui/index.js';
import { SAMPLE_CONTENT, isContentSparse } from '../data/samplePortfolio.js';

const DEVICES = [
  { id: 'desktop', label: 'Desktop', icon: Monitor, frameClass: 'w-full max-w-5xl' },
  { id: 'tablet', label: 'Tablet', icon: Tablet, frameClass: 'w-full max-w-[768px]' },
  { id: 'mobile', label: 'Mobile', icon: Smartphone, frameClass: 'w-full max-w-[375px]' },
];

export function ThemePreviewModal({
  theme,
  portfolioConfig,
  userContent,
  device,
  onDeviceChange,
  onUseTemplate,
  onClose,
  saving,
  isSelected,
}) {
  useEffect(() => {
    if (!theme) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [theme, onClose]);

  const [useSample, setUseSample] = useState(() => isContentSparse(userContent));

  useEffect(() => {
    setUseSample(isContentSparse(userContent));
  }, [userContent]);

  if (!theme || !userContent) return null;

  const content = useSample ? SAMPLE_CONTENT : userContent;
  const previewConfig = useSample
    ? {
        ...portfolioConfig,
        themeSettings: {
          ...portfolioConfig?.themeSettings,
          sectionVisibility: {
            about: true,
            experience: true,
            education: true,
            skills: true,
            certificates: true,
            projects: true,
            contact: true,
          },
        },
      }
    : portfolioConfig;

  const activeFrame = DEVICES.find((d) => d.id === device) || DEVICES[0];

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label={`${theme.name} template preview`}
    >
      <div className="min-h-16 border-b border-slate-800 bg-slate-950/95 px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <h2 className="font-semibold text-white truncate">{theme.name}</h2>
          <Badge>{theme.category || 'General'}</Badge>
          {isSelected && <Badge variant="accent">Active</Badge>}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg border border-slate-800 bg-slate-900 p-0.5" role="group" aria-label="Preview content">
            {[
              { id: 'sample', label: 'Sample data', icon: Sparkles, active: useSample },
              { id: 'mine', label: 'My content', icon: User, active: !useSample },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={item.active}
                  onClick={() => setUseSample(item.id === 'sample')}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors ${
                    item.active ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="inline-flex rounded-lg border border-slate-800 bg-slate-900 p-0.5">
            {DEVICES.map((item) => {
              const Icon = item.icon;
              const active = device === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onDeviceChange(item.id)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors ${
                    active ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">{item.label}</span>
                </button>
              );
            })}
          </div>

          <Button
            size="sm"
            loading={saving}
            disabled={isSelected}
            onClick={() => onUseTemplate(theme)}
          >
            {isSelected ? 'Currently Active' : 'Use this template'}
          </Button>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
            aria-label="Close preview"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div
        className="flex-1 overflow-y-auto p-3 sm:p-6 flex justify-center"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div
          className={`transition-all duration-300 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl h-fit ${activeFrame.frameClass}`}
        >
          {useSample && (
            <div className="bg-indigo-600/90 text-white text-xs font-medium text-center px-3 py-1.5">
              Showing sample content — switch to “My content” to see your own portfolio in this theme.
            </div>
          )}
          <PortfolioRenderer
            profile={content.profile}
            portfolio={previewConfig}
            education={content.education}
            experience={content.experience}
            skills={content.skills}
            certificates={content.certificates}
            projects={content.projects}
            contactSection={useSample ? <SampleContactForm /> : null}
            disableReveal
          />
        </div>
      </div>
    </div>
  );
}

function SampleContactForm() {
  const field = 'w-full rounded-lg border border-current/20 bg-transparent px-3 py-2 text-sm opacity-80';
  return (
    <form className="space-y-3" onSubmit={(e) => e.preventDefault()} aria-label="Sample contact form">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input className={field} placeholder="Your name" disabled />
        <input className={field} placeholder="Email address" disabled />
      </div>
      <textarea className={field} rows={3} placeholder="Say hello..." disabled />
      <button type="button" disabled className="rounded-lg px-4 py-2 text-sm font-semibold bg-current/10 opacity-80">
        Send message
      </button>
    </form>
  );
}
