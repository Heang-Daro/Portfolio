import { Link } from 'react-router-dom';
import { ArrowRight, Layers, FileText, QrCode, BarChart3, ShieldCheck, Palette } from 'lucide-react';
import { Badge, Button, Card } from '../components/ui/index.js';

const features = [
  {
    icon: Layers,
    title: 'Modular Portfolio Builder',
    description: 'Manage your profile, education, work experience, skills, and projects in one structured workspace.',
  },
  {
    icon: Palette,
    title: '14 Distinct Templates',
    description: 'Switch between Minimal, Terminal, Bento Grid, Glassmorphism, Magazine, and more without losing data.',
  },
  {
    icon: FileText,
    title: 'Resume Builder & PDF',
    description: 'Create multiple tailored resumes, select templates, and export clean PDFs on demand.',
  },
  {
    icon: QrCode,
    title: 'Instant Sharing & QR Codes',
    description: 'Publish to your /@username URL and download crisp PNG or SVG QR codes for resumes and slides.',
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
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-16 sm:pt-24 pb-14 text-center">
        <Badge variant="accent" className="mb-6 px-3 py-1">
          Public Portfolio Platform
        </Badge>
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white max-w-3xl mx-auto leading-[1.1]">
          Build, customize, and publish your professional portfolio.
        </h1>
        <p className="mt-6 text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
          PortfolioHub gives students, developers, designers, and professionals a single platform to showcase projects,
          generate PDF resumes, switch between 14 templates, and track visitor engagement.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5">
          <Link to="/register">
            <Button size="lg">
              Create your portfolio
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link to="/login">
            <Button variant="secondary" size="lg">
              Sign in to dashboard
            </Button>
          </Link>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card key={feature.title} className="hover:border-slate-700 transition-colors">
                <div className="h-10 w-10 rounded-xl bg-indigo-600/15 border border-indigo-500/30 flex items-center justify-center text-indigo-400 mb-4">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="text-lg font-semibold text-white">{feature.title}</h2>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">{feature.description}</p>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
}
