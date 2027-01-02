import { Link } from 'react-router-dom';
import { User, FolderKanban, FileText, Palette, Eye, BarChart3, ArrowUpRight, Copy } from 'lucide-react';
import { useAuthStore } from '../stores/authStore.js';
import { useToastStore } from '../stores/toastStore.js';
import { getShareUrl } from '../utils/shareUrl.js';
import { Badge, Button, Card, PageHeader } from '../components/ui/index.js';

const quickCards = [
  { to: '/dashboard/profile', title: 'Profile', desc: 'Edit bio, title, social links, and contact visibility', icon: User },
  { to: '/dashboard/projects', title: 'Projects', desc: 'Showcase your featured work with live link previews', icon: FolderKanban },
  { to: '/dashboard/resumes', title: 'Resumes', desc: 'Build and export tailored PDF resumes', icon: FileText },
  { to: '/dashboard/themes', title: 'Themes', desc: 'Explore 19 layouts and customize colors or fonts', icon: Palette },
  { to: '/dashboard/preview', title: 'Preview & Publish', desc: 'Preview across devices and publish your URL', icon: Eye },
  { to: '/dashboard/analytics', title: 'Analytics', desc: 'Monitor visitors, referrers, and project clicks', icon: BarChart3 },
];

export function DashboardPage() {
  const { profile } = useAuthStore();
  const { addToast } = useToastStore();

  return (
    <div className="space-y-8">
      <PageHeader
        title={`Welcome back${profile?.fullName ? `, ${profile.fullName}` : ''}`}
        description="Manage your portfolio content, choose a template, and track visitor engagement."
        actions={
          profile?.username && (
            <Link to="/dashboard/preview">
              <Button size="sm">
                Preview & Publish
                <ArrowUpRight className="h-4 w-4" />
              </Button>
            </Link>
          )
        }
      />

      {profile?.username && (
        <Card padding="p-4 sm:p-5" className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Badge variant="accent">Public Handle</Badge>
            <span className="text-sm font-mono text-slate-200 truncate">/@{profile.username}</span>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                navigator.clipboard.writeText(getShareUrl(profile.username));
                addToast({ type: 'success', message: 'Share link with preview copied' });
              }}
            >
              <Copy className="h-3.5 w-3.5" /> Copy Share Link
            </Button>
            <Link to="/dashboard/themes" className="text-xs font-medium text-indigo-400 hover:text-indigo-300">
              Browse 14 Templates →
            </Link>
          </div>
        </Card>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {quickCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link key={card.to} to={card.to} className="group block">
              <Card className="h-full hover:border-indigo-500/60 transition-colors">
                <div className="h-10 w-10 rounded-xl bg-indigo-600/15 border border-indigo-500/30 flex items-center justify-center text-indigo-400 mb-3.5 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="font-semibold text-white">{card.title}</h2>
                <p className="mt-1 text-sm text-slate-400 leading-relaxed">{card.desc}</p>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
