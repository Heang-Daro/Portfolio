import { useEffect, useState } from 'react';
import { BarChart3, Eye, Loader2, Users } from 'lucide-react';
import { engagementService } from '../services/engagementService.js';
import { getApiErrorMessage } from '../services/api.js';
import { useToastStore } from '../stores/toastStore.js';

export function AnalyticsPage() {
  const [overview, setOverview] = useState(null);
  const [visitors, setVisitors] = useState(null);
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToastStore();

  useEffect(() => {
    Promise.all([
      engagementService.getAnalyticsOverview(),
      engagementService.getVisitorBreakdown(),
      engagementService.getProjectAnalytics(),
    ])
      .then(([ov, vis, proj]) => {
        setOverview(ov);
        setVisitors(vis);
        setProjects(proj);
      })
      .catch((err) => addToast({ type: 'error', message: getApiErrorMessage(err) }))
      .finally(() => setLoading(false));
  }, [addToast]);

  if (loading) {
    return (
      <div className="py-16 flex justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-indigo-500" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Analytics</h1>
        <p className="text-sm text-slate-400">Privacy-first visitor metrics and project engagement.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center">
            <Eye className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm text-slate-400">Total Portfolio Views</p>
            <p className="text-2xl font-bold text-white">{overview?.totalViews ?? 0}</p>
          </div>
        </div>
        <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 flex items-center gap-4">
          <div className="h-12 w-12 rounded-xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center">
            <Users className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm text-slate-400">Unique Visitors</p>
            <p className="text-2xl font-bold text-white">{overview?.uniqueVisitors ?? 0}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 space-y-4">
          <h2 className="text-lg font-semibold text-white">Top Referrers</h2>
          {overview?.topReferrers?.length ? (
            <ul className="space-y-2 text-sm">
              {overview.topReferrers.map((r) => (
                <li key={r.referrer} className="flex items-center justify-between text-slate-300">
                  <span>{r.referrer}</span>
                  <span className="font-semibold text-white">{r.count}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-slate-400">No referrer data yet.</p>
          )}
        </section>

        <section className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 space-y-4">
          <h2 className="text-lg font-semibold text-white">Devices & Browsers</h2>
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-xs uppercase text-slate-400 mb-2">Devices</p>
              {visitors?.devices?.length ? (
                visitors.devices.map((d) => (
                  <div key={d.device} className="flex justify-between text-slate-300 py-0.5 capitalize">
                    <span>{d.device}</span>
                    <span>{d.count}</span>
                  </div>
                ))
              ) : (
                <p className="text-slate-500">None</p>
              )}
            </div>
            <div>
              <p className="text-xs uppercase text-slate-400 mb-2">Browsers</p>
              {visitors?.browsers?.length ? (
                visitors.browsers.map((b) => (
                  <div key={b.browser} className="flex justify-between text-slate-300 py-0.5">
                    <span>{b.browser}</span>
                    <span>{b.count}</span>
                  </div>
                ))
              ) : (
                <p className="text-slate-500">None</p>
              )}
            </div>
          </div>
        </section>
      </div>

      <section className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 space-y-4">
        <div className="flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-indigo-400" />
          <h2 className="text-lg font-semibold text-white">Project Engagement</h2>
        </div>
        {projects.length === 0 ? (
          <p className="text-sm text-slate-400">No project views recorded yet.</p>
        ) : (
          <div className="space-y-2 text-sm">
            {projects.map((p) => (
              <div key={p.projectId} className="flex items-center justify-between py-2 border-b border-slate-800 last:border-0">
                <span className="text-slate-200 font-medium">{p.title}</span>
                <span className="text-indigo-300 font-semibold">{p.views} views</span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
