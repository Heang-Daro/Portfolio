import { Link } from 'react-router-dom';
import { User, FolderKanban, FileText, Palette, Eye, BarChart3 } from 'lucide-react';
import { useAuthStore } from '../stores/authStore.js';

const quickCards = [
  { to: '/dashboard/profile', title: 'Profile', desc: 'Edit bio, title, social links, and visibility', icon: User },
  { to: '/dashboard/projects', title: 'Projects', desc: 'Showcase your featured work and live demos', icon: FolderKanban },
  { to: '/dashboard/resumes', title: 'Resumes', desc: 'Build and export tailored PDF resumes', icon: FileText },
  { to: '/dashboard/themes', title: 'Themes', desc: 'Customize colors, fonts, and section order', icon: Palette },
  { to: '/dashboard/preview', title: 'Preview & Publish', desc: 'Review and publish your public portfolio', icon: Eye },
  { to: '/dashboard/analytics', title: 'Analytics', desc: 'Monitor visitors, referrers, and project views', icon: BarChart3 },
];

export function DashboardPage() {
  const { profile } = useAuthStore();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white">
          Welcome back{profile?.fullName ? `, ${profile.fullName}` : ''}
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Build your portfolio sections and publish when you&apos;re ready.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {quickCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.to}
              to={card.to}
              className="p-5 rounded-xl border border-slate-800 bg-slate-900/60 hover:border-indigo-500/60 transition-colors group"
            >
              <div className="h-10 w-10 rounded-lg bg-indigo-600/15 border border-indigo-500/30 flex items-center justify-center text-indigo-400 mb-3 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                <Icon className="h-5 w-5" />
              </div>
              <h2 className="font-semibold text-white">{card.title}</h2>
              <p className="mt-1 text-sm text-slate-400">{card.desc}</p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
