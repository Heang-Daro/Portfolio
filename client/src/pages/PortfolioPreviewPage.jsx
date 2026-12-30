import { useEffect, useState } from 'react';
import { Copy, ExternalLink, FileText, Globe, Lock, Monitor, Save, Smartphone, Tablet, Type } from 'lucide-react';
import { profileService } from '../services/profileService.js';
import { portfolioService } from '../services/portfolioService.js';
import {
  certificatesService,
  educationService,
  experienceService,
  projectsService,
  skillsService,
} from '../services/portfolioBuilderService.js';
import { getApiErrorMessage } from '../services/api.js';
import { useToastStore } from '../stores/toastStore.js';
import { PortfolioRenderer } from '../components/PortfolioRenderer.jsx';
import { getShareUrl } from '../utils/shareUrl.js';
import { Badge, Button, Card, LoadingState, PageHeader } from '../components/ui/index.js';

export function PortfolioPreviewPage() {
  const [data, setData] = useState(null);
  const [device, setDevice] = useState('desktop');
  const [seoTitle, setSeoTitle] = useState('');
  const [seoDescription, setSeoDescription] = useState('');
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
      certificatesService.list({ limit: 50 }),
      projectsService.list({ limit: 50 }),
    ])
      .then(([profile, portfolio, edu, exp, skills, certs, proj]) => {
        setData({
          profile,
          portfolio,
          education: edu.items,
          experience: exp.items,
          skills: skills.items,
          certificates: certs.items,
          projects: proj.items.filter((p) => p.visibility !== 'private'),
        });
        setSeoTitle(portfolio.seo?.title || '');
        setSeoDescription(portfolio.seo?.description || '');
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

  async function handleSaveSeo(e) {
    e.preventDefault();
    setBusy(true);
    try {
      const updated = await portfolioService.updateMe({
        seo: { title: seoTitle, description: seoDescription },
      });
      setData((prev) => ({ ...prev, portfolio: updated }));
      addToast({ type: 'success', message: 'SEO settings saved' });
    } catch (err) {
      addToast({ type: 'error', message: getApiErrorMessage(err) });
    } finally {
      setBusy(false);
    }
  }

  if (loading || !data) {
    return <LoadingState label="Preparing live portfolio preview..." />;
  }

  const status = data.portfolio.status;
  const publicPath = `/@${data.profile.username}`;
  const statusVariant = status === 'published' ? 'success' : status === 'unlisted' ? 'warning' : 'default';

  return (
    <div className="space-y-6">
      <PageHeader
        title="Preview & Publish"
        description={`Public handle: ${publicPath}`}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={statusVariant} className="capitalize mr-1">
              {status}
            </Badge>
            <Button size="sm" loading={busy} onClick={() => handlePublish('published')}>
              <Globe className="h-4 w-4" /> Publish
            </Button>
            <Button variant="secondary" size="sm" disabled={busy} onClick={() => handlePublish('unlisted')}>
              Unlisted
            </Button>
            <Button variant="ghost" size="sm" disabled={busy} onClick={() => handlePublish('draft')}>
              <Lock className="h-4 w-4" /> Draft
            </Button>
            {status !== 'draft' && (
              <>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => {
                    navigator.clipboard.writeText(getShareUrl(data.profile.username));
                    addToast({ type: 'success', message: 'Share link with preview copied' });
                  }}
                >
                  <Copy className="h-3.5 w-3.5" /> Copy Share Link
                </Button>
                <a href={publicPath} target="_blank" rel="noreferrer">
                  <Button variant="secondary" size="sm">
                    Open Live <ExternalLink className="h-4 w-4" />
                  </Button>
                </a>
              </>
            )}
          </div>
        }
      />

      <Card padding="p-5">
        <form onSubmit={handleSaveSeo} className="grid grid-cols-1 md:grid-cols-[1fr_1fr_auto] gap-4 items-end">
          <div className="space-y-1.5">
            <label htmlFor="seo-title" className="flex items-center gap-1.5 text-xs font-medium text-slate-300">
              <Type className="h-3.5 w-3.5 text-slate-400 shrink-0" />
              <span>SEO Page Title</span>
            </label>
            <input
              id="seo-title"
              value={seoTitle}
              onChange={(e) => setSeoTitle(e.target.value)}
              placeholder={`${data.profile.fullName} — Portfolio`}
              className="ph-input"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="seo-desc" className="flex items-center gap-1.5 text-xs font-medium text-slate-300">
              <FileText className="h-3.5 w-3.5 text-slate-400 shrink-0" />
              <span>SEO Meta Description</span>
            </label>
            <input
              id="seo-desc"
              value={seoDescription}
              onChange={(e) => setSeoDescription(e.target.value)}
              placeholder="Brief summary for search engines and social cards"
              className="ph-input"
            />
          </div>
          <Button type="submit" variant="secondary" loading={busy}>
            <Save className="h-4 w-4" /> Save SEO
          </Button>
        </form>
      </Card>

      <div className="flex items-center justify-between gap-4">
        <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Viewport</span>
        <div className="inline-flex rounded-lg border border-slate-800 bg-slate-900 p-0.5">
          {[
            { id: 'desktop', label: 'Desktop', icon: Monitor },
            { id: 'tablet', label: 'Tablet', icon: Tablet },
            { id: 'mobile', label: 'Mobile', icon: Smartphone },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setDevice(item.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  device === item.id ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex justify-center">
        <div
          className={`transition-all duration-300 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl ${
            device === 'mobile' ? 'w-full max-w-[375px]' : device === 'tablet' ? 'w-full max-w-[768px]' : 'w-full'
          }`}
        >
          <PortfolioRenderer
            profile={data.profile}
            portfolio={data.portfolio}
            education={data.education}
            experience={data.experience}
            skills={data.skills}
            certificates={data.certificates}
            projects={data.projects}
            disableReveal
          />
        </div>
      </div>
    </div>
  );
}
