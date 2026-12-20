import { Link } from 'react-router-dom';
import { ArrowRight, Layers, FileText, QrCode, BarChart3, ShieldCheck, Palette } from 'lucide-react';

const features = [
  {
    icon: Layers,
    title: 'Modular Portfolio Builder',
    description: 'Manage your profile, education, work experience, skills, and projects in one structured workspace.',
  },
  {
    icon: Palette,
    title: 'Theme Engine',
    description: 'Switch between Minimal, Modern, Creative, and Developer themes without ever losing your content.',
  },
  {
    icon: FileText,
    title: 'Resume Builder & PDF',
    description: 'Create multiple tailored resumes, preview templates live, and export clean PDFs on demand.',
  },
  {
    icon: QrCode,
    title: 'Instant Sharing & QR Codes',
    description: 'Publish to a clean public URL and download PNG or SVG QR codes for resumes and business cards.',
  },
  {
    icon: BarChart3,
    title: 'Privacy-First Analytics',
    description: 'Track page views, unique visitors, referrers, devices, and project engagement without invasive tracking.',
  },
  {
    icon: ShieldCheck,
    title: 'Built-in Contact Inbox',
    description: 'Receive messages through a rate-limited public contact form without exposing your personal email.',
  },
];

export function LandingPage() {
  return (
    <div className="relative overflow-hidden">
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-medium mb-6">
          Public Portfolio Platform
        </div>
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white max-w-3xl mx-auto leading-tight">
          Build, customize, and publish your professional portfolio.
        </h1>
        <p className="mt-6 text-lg text-slate-300 max-w-2xl mx-auto">
          PortfolioHub gives students, developers, designers, and professionals a single platform to showcase projects,
          generate resumes, switch themes, and track visitor engagement.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/register"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium transition-colors"
          >
            Create your portfolio
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-slate-700 hover:border-slate-500 text-slate-200 font-medium transition-colors"
          >
            Sign in to dashboard
          </Link>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="p-6 rounded-xl border border-slate-800 bg-slate-900/50 hover:border-slate-700 transition-colors"
              >
                <div className="h-10 w-10 rounded-lg bg-indigo-600/15 border border-indigo-500/30 flex items-center justify-center text-indigo-400 mb-4">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="text-lg font-semibold text-white">{feature.title}</h2>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
