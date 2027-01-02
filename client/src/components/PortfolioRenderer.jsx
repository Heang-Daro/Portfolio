import { Award, Calendar, ExternalLink } from 'lucide-react';
import { SOCIAL_META } from './layouts/layoutUtils.jsx';
import { MinimalLayout } from './layouts/MinimalLayout.jsx';
import { DeveloperTerminalLayout } from './layouts/DeveloperTerminalLayout.jsx';
import { BentoGridLayout } from './layouts/BentoGridLayout.jsx';
import { CreativeGalleryLayout } from './layouts/CreativeGalleryLayout.jsx';
import { ModernSidebarLayout } from './layouts/ModernSidebarLayout.jsx';
import { GlassLayout } from './layouts/GlassLayout.jsx';
import { NeoBrutalismLayout } from './layouts/NeoBrutalismLayout.jsx';
import { TimelineLayout } from './layouts/TimelineLayout.jsx';
import { SidebarLayout } from './layouts/SidebarLayout.jsx';
import { MagazineLayout } from './layouts/MagazineLayout.jsx';
import { DesktopOsLayout } from './layouts/DesktopOsLayout.jsx';
import { RpgQuestLayout } from './layouts/RpgQuestLayout.jsx';
import { StreamingLayout } from './layouts/StreamingLayout.jsx';
import { BlueprintLayout } from './layouts/BlueprintLayout.jsx';
import { AuroraOrbitLayout } from './layouts/AuroraOrbitLayout.jsx';
import { SwissGridLayout } from './layouts/SwissGridLayout.jsx';
import { SynthwaveLayout } from './layouts/SynthwaveLayout.jsx';
import { LuxeSerifLayout } from './layouts/LuxeSerifLayout.jsx';
import { ScrapbookLayout } from './layouts/ScrapbookLayout.jsx';
import { ComicPopLayout } from './layouts/ComicPopLayout.jsx';
import { BotanicalLayout } from './layouts/BotanicalLayout.jsx';
import { CyberHudLayout } from './layouts/CyberHudLayout.jsx';
import { ZenInkLayout } from './layouts/ZenInkLayout.jsx';
import { AngkorHeritageLayout } from './layouts/AngkorHeritageLayout.jsx';
import { RoyalSilkLayout } from './layouts/RoyalSilkLayout.jsx';
import { LotusPondLayout } from './layouts/LotusPondLayout.jsx';

// Layouts that render certificates themselves; the rest get the shared section below.
const NATIVE_CERTIFICATE_THEMES = new Set(['aurora-orbit', 'angkor-heritage', 'royal-silk', 'lotus-pond']);

const LAYOUT_COMPONENTS = {
  minimal: MinimalLayout,
  developer: DeveloperTerminalLayout,
  'bento-grid': BentoGridLayout,
  creative: CreativeGalleryLayout,
  glass: GlassLayout,
  'neo-brutalism': NeoBrutalismLayout,
  timeline: TimelineLayout,
  sidebar: SidebarLayout,
  magazine: MagazineLayout,
  'desktop-os': DesktopOsLayout,
  'rpg-quest': RpgQuestLayout,
  streaming: StreamingLayout,
  blueprint: BlueprintLayout,
  'aurora-orbit': AuroraOrbitLayout,
  'swiss-grid': SwissGridLayout,
  synthwave: SynthwaveLayout,
  'luxe-serif': LuxeSerifLayout,
  scrapbook: ScrapbookLayout,
  'comic-pop': ComicPopLayout,
  botanical: BotanicalLayout,
  'cyber-hud': CyberHudLayout,
  'zen-ink': ZenInkLayout,
  'angkor-heritage': AngkorHeritageLayout,
  'royal-silk': RoyalSilkLayout,
  'lotus-pond': LotusPondLayout,
  modern: ModernSidebarLayout,
};

export function PortfolioRenderer({
  profile,
  portfolio,
  education = [],
  experience = [],
  skills = [],
  certificates = [],
  projects = [],
  contactSection = null,
  onProjectClick = null,
  disableReveal = false,
}) {
  const themeSlug = portfolio?.themeSlug || 'modern';
  const colors = portfolio?.themeSettings?.colors || {
    primary: '#6366f1',
    background: '#09090b',
    surface: '#18181b',
    text: '#f4f4f5',
    accent: '#38bdf8',
  };
  const typography = portfolio?.themeSettings?.typography || {
    headingFont: 'Plus Jakarta Sans',
    bodyFont: 'Inter',
  };
  const baseOrder = portfolio?.themeSettings?.sectionOrder || [
    'about',
    'experience',
    'education',
    'skills',
    'certificates',
    'projects',
    'contact',
  ];
  const sectionOrder =
    certificates.length > 0 && !baseOrder.includes('certificates')
      ? [
          ...baseOrder.slice(0, baseOrder.indexOf('projects') >= 0 ? baseOrder.indexOf('projects') : baseOrder.length),
          'certificates',
          ...baseOrder.slice(baseOrder.indexOf('projects') >= 0 ? baseOrder.indexOf('projects') : baseOrder.length),
        ]
      : baseOrder;
  const visibility = portfolio?.themeSettings?.sectionVisibility || {
    about: true,
    experience: true,
    education: true,
    skills: true,
    certificates: true,
    projects: true,
    contact: true,
  };

  const shared = {
    profile,
    education,
    experience,
    skills,
    certificates,
    projects,
    contactSection,
    onProjectClick,
    disableReveal,
    colors,
    typography,
    sectionOrder,
    activeSocials: SOCIAL_META.filter((item) => profile?.socialLinks?.[item.key]),
    showAbout: visibility.about !== false,
    showExp: visibility.experience !== false && experience.length > 0,
    showEdu: visibility.education !== false && education.length > 0,
    showSkills: visibility.skills !== false && skills.length > 0,
    showCerts: visibility.certificates !== false && certificates.length > 0,
    showProjects: visibility.projects !== false && projects.length > 0,
    showContact: visibility.contact !== false && Boolean(contactSection),
  };

  const LayoutComponent = LAYOUT_COMPONENTS[themeSlug] || ModernSidebarLayout;

  return (
    <div className="ph-portfolio-premium" data-theme={themeSlug}>
      <LayoutComponent {...shared} />
      {shared.showCerts && !NATIVE_CERTIFICATE_THEMES.has(themeSlug) && (
        <section
          className="py-12 px-4 sm:px-6 border-t border-white/10"
          style={{
            backgroundColor: colors.background,
            color: colors.text,
            fontFamily: `${typography.bodyFont}, system-ui, sans-serif`,
          }}
        >
          <div className="max-w-5xl mx-auto space-y-6">
            <div className="flex items-center gap-2.5">
              <Award className="h-5 w-5" style={{ color: colors.accent }} />
              <h2
                className="text-2xl font-bold"
                style={{ fontFamily: `${typography.headingFont}, system-ui, sans-serif` }}
              >
                Certificates
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {certificates.map((cert) => (
                <article
                  key={cert._id}
                  className="rounded-2xl border border-white/10 overflow-hidden flex flex-col justify-between"
                  style={{ backgroundColor: colors.surface }}
                >
                  <div>
                    {cert.imageUrl && (
                      <div className="aspect-[4/3] bg-white p-2">
                        <img
                          src={cert.imageUrl}
                          alt={cert.title}
                          className="h-full w-full object-contain rounded"
                        />
                      </div>
                    )}
                    <div className="p-4 space-y-2">
                      <span
                        className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium"
                        style={{ backgroundColor: `${colors.primary}22`, color: colors.accent }}
                      >
                        {cert.issuer}
                      </span>
                      <h3 className="font-bold text-base">{cert.title}</h3>
                      {cert.description && <p className="text-xs opacity-75 line-clamp-2">{cert.description}</p>}
                    </div>
                  </div>
                  <div className="px-4 py-3 border-t border-white/10 flex items-center justify-between text-xs opacity-75">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {cert.issueDate ? new Date(cert.issueDate).toLocaleDateString() : ''}
                    </span>
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-medium"
                        style={{ color: colors.accent }}
                      >
                        Verify <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
