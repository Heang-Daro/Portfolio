import { useEffect, useState } from 'react';
import { ExternalLink, Globe, Loader2, Lock } from 'lucide-react';
import { profileService } from '../services/profileService.js';
import { portfolioService } from '../services/portfolioService.js';
import {
  educationService,
  experienceService,
  projectsService,
  skillsService,
} from '../services/portfolioBuilderService.js';
import { getApiErrorMessage } from '../services/api.js';
import { useToastStore } from '../stores/toastStore.js';
import { PortfolioRenderer } from '../components/PortfolioRenderer.jsx';

export function PortfolioPreviewPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const { addToast } = useToastStore();

  useEffect(() => {
    Promise.all([
      profileService.getMe(),
      portfolioService.getMe(),
      educationService.list({ limit: 50 }),
      experienceService.list({ limit: 50 }),
      skillsService.list({ limit: 100 }),
      projectsService.list({ limit: 50 }),
    ])
      .then(([profile, portfolio, edu, exp, skills, proj]) => {
        setData({
          profile,
          portfolio,
          education: edu.items,
          experience: exp.items,
          skills: skills.items,
          projects: proj.items.filter((p) => p.visibility !== 'private'),
        });
      })
      .catch((err) => addToast({ type: 'error', message: getApiErrorMessage(err) }))
      .finally(() => setLoading(false));
  }, [addToast]);

  async function handlePublish(status) {
    setBusy(true);
    try {
      const updated =
        status === 'draft' ? await portfolioService.unpublish() : await portfolioService.publish(status);
      setData((prev) => ({ ...prev, portfolio: updated }));
      addToast({
        type: 'success',
        message: status === 'draft' ? 'Portfolio moved to draft' : `Portfolio set to ${status}`,
      });
    } catch (err) {
      addToast({ type: 'error', message: getApiErrorMessage(err) });
    } finally {
      setBusy(false);
    }
  }

  if (loading || !data) {
    return (
      <div className="py-16 flex justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-indigo-500" />
      </div>
    );
  }

  const status = data.portfolio.status;
  const publicPath = `/@${data.profile.username}`;

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold text-white">Preview & Publish</h1>
            <span
              className={`text-xs px-2.5 py-0.5 rounded-full font-medium capitalize ${
                status === 'published'
                  ? 'bg-emerald-500/20 text-emerald-300'
                  : status === 'unlisted'
                    ? 'bg-amber-500/20 text-amber-300'
                    : 'bg-slate-800 text-slate-300'
              }`}
            >
              {status}
            </span>
          </div>
          <p className="text-sm text-slate-400 mt-1">
            Public URL: <span className="text-indigo-300">{publicPath}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={busy}
            onClick={() => handlePublish('published')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-sm font-medium text-white"
          >
            <Globe className="h-4 w-4" /> Publish
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() => handlePublish('unlisted')}
            className="px-3.5 py-2 rounded-lg border border-slate-700 hover:border-slate-500 text-sm text-slate-200"
          >
            Unlisted
          </button>
          <button
            type="button"
            disabled={busy}
            onClick={() => handlePublish('draft')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-700 hover:border-slate-500 text-sm text-slate-300"
          >
            <Lock className="h-4 w-4" /> Draft
          </button>
          {status !== 'draft' && (
            <a
              href={publicPath}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm text-white"
            >
              Open Live <ExternalLink className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-800 overflow-hidden shadow-2xl">
        <PortfolioRenderer
          profile={data.profile}
          portfolio={data.portfolio}
          education={data.education}
          experience={data.experience}
          skills={data.skills}
          projects={data.projects}
        />
      </div>
    </div>
  );
}
