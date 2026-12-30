import { useEffect } from 'react';
import { Monitor, Smartphone, Tablet, X } from 'lucide-react';
import { PortfolioRenderer } from './PortfolioRenderer.jsx';
import { Badge, Button } from './ui/index.js';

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

  if (!theme || !userContent) return null;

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
          <PortfolioRenderer
            profile={userContent.profile}
            portfolio={portfolioConfig}
            education={userContent.education}
            experience={userContent.experience}
            skills={userContent.skills}
            certificates={userContent.certificates}
            projects={userContent.projects}
            disableReveal
          />
        </div>
      </div>
    </div>
  );
}
