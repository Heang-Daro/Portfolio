import { useEffect, useRef, useState } from 'react';
import { GlassLayout } from './layouts/GlassLayout.jsx';
import { NeoBrutalismLayout } from './layouts/NeoBrutalismLayout.jsx';
import { TimelineLayout } from './layouts/TimelineLayout.jsx';
import { SidebarLayout } from './layouts/SidebarLayout.jsx';
import { MagazineLayout } from './layouts/MagazineLayout.jsx';
import { DesktopOsLayout } from './layouts/DesktopOsLayout.jsx';
import { RpgQuestLayout } from './layouts/RpgQuestLayout.jsx';
import { StreamingLayout } from './layouts/StreamingLayout.jsx';
import { BlueprintLayout } from './layouts/BlueprintLayout.jsx';
import {
  Briefcase,
  Code2,
  ExternalLink,
  FolderGit2,
  Github,
  Globe,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Terminal,
  Twitter,
  Youtube,
} from 'lucide-react';

const SOCIAL_META = [
  { key: 'github', label: 'GitHub', icon: Github },
  { key: 'linkedin', label: 'LinkedIn', icon: Linkedin },
  { key: 'twitter', label: 'Twitter', icon: Twitter },
  { key: 'youtube', label: 'YouTube', icon: Youtube },
  { key: 'dribbble', label: 'Dribbble', icon: Globe },
  { key: 'behance', label: 'Behance', icon: Globe },
];

function RevealOnScroll({ children, className = '', disabled = false }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(disabled || typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    if (visible || !ref.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [visible]);

  if (disabled) return <div className={className}>{children}</div>;

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } ${className}`}
    >
      {children}
    </div>
  );
}

function getInitials(name) {
  return (name || 'PH')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export function PortfolioRenderer({
  profile,
  portfolio,
  education = [],
  experience = [],
  skills = [],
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
  const sectionOrder = portfolio?.themeSettings?.sectionOrder || [
    'about',
    'experience',
    'education',
    'skills',
    'projects',
    'contact',
  ];
  const visibility = portfolio?.themeSettings?.sectionVisibility || {
    about: true,
    experience: true,
    education: true,
    skills: true,
    projects: true,
    contact: true,
  };

  const activeSocials = SOCIAL_META.filter((item) => profile?.socialLinks?.[item.key]);
  const showAbout = visibility.about !== false;
  const showExp = visibility.experience !== false && experience.length > 0;
  const showEdu = visibility.education !== false && education.length > 0;
  const showSkills = visibility.skills !== false && skills.length > 0;
  const showProjects = visibility.projects !== false && projects.length > 0;
  const showContact = visibility.contact !== false && Boolean(contactSection);

  const shared = {
    profile,
    education,
    experience,
    skills,
    projects,
    contactSection,
    onProjectClick,
    disableReveal,
    colors,
    typography,
    sectionOrder,
    activeSocials,
    showAbout,
    showExp,
    showEdu,
    showSkills,
    showProjects,
    showContact,
  };

  const wrapPremium = (layout) => (
    <div className="ph-portfolio-premium" data-theme={themeSlug}>
      {layout}
    </div>
  );

  if (themeSlug === 'minimal') return wrapPremium(<MinimalLayout {...shared} />);
  if (themeSlug === 'developer') return wrapPremium(<DeveloperTerminalLayout {...shared} />);
  if (themeSlug === 'bento-grid') return wrapPremium(<BentoGridLayout {...shared} />);
  if (themeSlug === 'creative') return wrapPremium(<CreativeGalleryLayout {...shared} />);
  if (themeSlug === 'glass') return wrapPremium(<GlassLayout {...shared} />);
  if (themeSlug === 'neo-brutalism') return wrapPremium(<NeoBrutalismLayout {...shared} />);
  if (themeSlug === 'timeline') return wrapPremium(<TimelineLayout {...shared} />);
  if (themeSlug === 'sidebar') return wrapPremium(<SidebarLayout {...shared} />);
  if (themeSlug === 'magazine') return wrapPremium(<MagazineLayout {...shared} />);
  if (themeSlug === 'desktop-os') return wrapPremium(<DesktopOsLayout {...shared} />);
  if (themeSlug === 'rpg-quest') return wrapPremium(<RpgQuestLayout {...shared} />);
  if (themeSlug === 'streaming') return wrapPremium(<StreamingLayout {...shared} />);
  if (themeSlug === 'blueprint') return wrapPremium(<BlueprintLayout {...shared} />);
  return wrapPremium(<ModernSidebarLayout {...shared} />);
}

/* -------------------------------------------------------------------------- */
/* 1. MINIMAL: Swiss editorial, centered narrow column, pure typography       */
/* -------------------------------------------------------------------------- */
function MinimalLayout({
  profile,
  education,
  experience,
  skills,
  projects,
  contactSection,
  onProjectClick,
  disableReveal,
  colors,
  typography,
  activeSocials,
  showAbout,
  showExp,
  showEdu,
  showSkills,
  showProjects,
  showContact,
}) {
  return (
    <div
      style={{
        backgroundColor: colors.background,
        color: colors.text,
        fontFamily: `${typography.bodyFont}, system-ui, sans-serif`,
      }}
      className="min-h-full py-12 px-6"
    >
      <div className="max-w-2xl mx-auto space-y-14">
        {showAbout && (
          <header className="space-y-4">
            <div className="flex items-center gap-4">
              {profile?.profilePhotoUrl && (
                <img
                  src={profile.profilePhotoUrl}
                  alt={profile.fullName}
                  className="h-14 w-14 rounded-full object-cover grayscale hover:grayscale-0 transition-all"
                />
              )}
              <div>
                <h1
                  className="text-3xl sm:text-4xl font-bold tracking-tight"
                  style={{ fontFamily: `${typography.headingFont}, system-ui, sans-serif` }}
                >
                  {profile?.fullName || 'Portfolio Owner'}
                </h1>
                {profile?.professionalTitle && (
                  <p className="text-sm opacity-70 mt-0.5">{profile.professionalTitle}</p>
                )}
              </div>
            </div>
            {profile?.bio && (
              <p className="text-base leading-relaxed opacity-85 whitespace-pre-line">{profile.bio}</p>
            )}
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium opacity-75 pt-1">
              {profile?.location && <span>{profile.location}</span>}
              {profile?.website && (
                <a href={profile.website} target="_blank" rel="noreferrer" className="underline underline-offset-4">
                  Website
                </a>
              )}
              {activeSocials.map((s) => (
                <a
                  key={s.key}
                  href={profile.socialLinks[s.key]}
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-4"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </header>
        )}

        {showExp && (
          <RevealOnScroll disabled={disableReveal}>
            <section className="border-t pt-8 space-y-5" style={{ borderColor: `${colors.text}20` }}>
              <h2 className="text-xs uppercase tracking-[0.2em] font-semibold opacity-60">Experience</h2>
              <div className="space-y-6">
                {experience.map((exp) => (
                  <div key={exp._id} className="grid grid-cols-1 sm:grid-cols-[140px_1fr] gap-2">
                    <span className="text-xs opacity-60 tabular-nums pt-1">
                      {exp.startDate?.slice(0, 4)} — {exp.isCurrent ? 'Now' : exp.endDate?.slice(0, 4) || ''}
                    </span>
                    <div>
                      <h3 className="font-semibold text-base">
                        {exp.position} · <span style={{ color: colors.accent }}>{exp.company}</span>
                      </h3>
                      {exp.description && <p className="text-sm opacity-80 mt-1 leading-relaxed">{exp.description}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </RevealOnScroll>
        )}

        {showProjects && (
          <RevealOnScroll disabled={disableReveal}>
            <section className="border-t pt-8 space-y-5" style={{ borderColor: `${colors.text}20` }}>
              <h2 className="text-xs uppercase tracking-[0.2em] font-semibold opacity-60">Selected Work</h2>
              <div className="divide-y" style={{ borderColor: `${colors.text}14` }}>
                {projects.map((proj) => (
                  <div key={proj._id} className="py-4 first:pt-0 last:pb-0 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-semibold text-base">{proj.title}</h3>
                      <p className="text-sm opacity-75 mt-1">{proj.description}</p>
                    </div>
                    <div className="flex items-center gap-3 text-xs shrink-0 pt-1">
                      {proj.liveDemoUrl && (
                        <a
                          href={proj.liveDemoUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={() => onProjectClick?.(proj._id)}
                          className="underline underline-offset-4"
                          style={{ color: colors.accent }}
                        >
                          Visit ↗
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </RevealOnScroll>
        )}

        {showSkills && (
          <RevealOnScroll disabled={disableReveal}>
            <section className="border-t pt-8 space-y-3" style={{ borderColor: `${colors.text}20` }}>
              <h2 className="text-xs uppercase tracking-[0.2em] font-semibold opacity-60">Skills</h2>
              <p className="text-sm leading-relaxed opacity-85">
                {skills.map((s) => s.name).join(' · ')}
              </p>
            </section>
          </RevealOnScroll>
        )}

        {showEdu && (
          <RevealOnScroll disabled={disableReveal}>
            <section className="border-t pt-8 space-y-4" style={{ borderColor: `${colors.text}20` }}>
              <h2 className="text-xs uppercase tracking-[0.2em] font-semibold opacity-60">Education</h2>
              {education.map((edu) => (
                <div key={edu._id} className="flex justify-between gap-4 text-sm">
                  <div>
                    <span className="font-medium">{edu.degree}</span> · <span className="opacity-75">{edu.institution}</span>
                  </div>
                  <span className="text-xs opacity-60 shrink-0">{edu.startDate?.slice(0, 4)}</span>
                </div>
              ))}
            </section>
          </RevealOnScroll>
        )}

        {showContact && (
          <RevealOnScroll disabled={disableReveal}>
            <section className="border-t pt-8" style={{ borderColor: `${colors.text}20` }}>
              {contactSection}
            </section>
          </RevealOnScroll>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. DEVELOPER TERMINAL: OS window chrome, command prompts, JSON blocks      */
/* -------------------------------------------------------------------------- */
function DeveloperTerminalLayout({
  profile,
  education,
  experience,
  skills,
  projects,
  contactSection,
  onProjectClick,
  disableReveal,
  colors,
  activeSocials,
  showAbout,
  showExp,
  showEdu,
  showSkills,
  showProjects,
  showContact,
}) {
  return (
    <div
      style={{
        backgroundColor: colors.background,
        color: colors.text,
        fontFamily: 'JetBrains Mono, ui-monospace, SFMono-Regular, Menlo, monospace',
      }}
      className="min-h-full p-4 sm:p-8"
    >
      <div
        className="max-w-5xl mx-auto rounded-2xl border overflow-hidden shadow-2xl"
        style={{ backgroundColor: colors.surface, borderColor: `${colors.primary}44` }}
      >
        {/* Terminal Title Bar */}
        <div
          className="px-4 py-3 border-b flex items-center justify-between text-xs"
          style={{ borderColor: `${colors.primary}33`, backgroundColor: `${colors.background}aa` }}
        >
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-rose-500/80" />
            <span className="h-3 w-3 rounded-full bg-amber-400/80" />
            <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
            <span className="ml-2 opacity-75">
              {profile?.username || 'dev'}@portfoliohub:~
            </span>
          </div>
          <span style={{ color: colors.accent }}>zsh · UTF-8</span>
        </div>

        <div className="p-5 sm:p-8 space-y-10 text-sm">
          {showAbout && (
            <section className="space-y-4 animate-fade-in-up">
              <p className="text-xs" style={{ color: colors.primary }}>
                $ whoami --verbose
              </p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
                {profile?.profilePhotoUrl && (
                  <img
                    src={profile.profilePhotoUrl}
                    alt={profile.fullName}
                    className="h-20 w-20 rounded-xl object-cover border-2"
                    style={{ borderColor: colors.primary }}
                  />
                )}
                <div>
                  <h1 className="text-2xl sm:text-4xl font-bold" style={{ color: colors.text }}>
                    {profile?.fullName || 'Developer'}
                  </h1>
                  {profile?.professionalTitle && (
                    <p className="mt-1 text-base" style={{ color: colors.accent }}>
                      &gt; {profile.professionalTitle}
                    </p>
                  )}
                </div>
              </div>

              <div
                className="p-4 rounded-xl border text-xs sm:text-sm space-y-1.5"
                style={{ backgroundColor: colors.background, borderColor: `${colors.text}1a` }}
              >
                {profile?.location && (
                  <p>
                    <span style={{ color: colors.primary }}>location:</span> &quot;{profile.location}&quot;
                  </p>
                )}
                {profile?.bio && (
                  <p className="opacity-85 leading-relaxed whitespace-pre-line">
                    <span style={{ color: colors.primary }}>bio:</span> {profile.bio}
                  </p>
                )}
                {activeSocials.length > 0 && (
                  <div className="flex flex-wrap gap-3 pt-2">
                    {activeSocials.map((s) => (
                      <a
                        key={s.key}
                        href={profile.socialLinks[s.key]}
                        target="_blank"
                        rel="noreferrer"
                        className="underline"
                        style={{ color: colors.accent }}
                      >
                        [{s.label}]
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </section>
          )}

          {showSkills && (
            <RevealOnScroll disabled={disableReveal}>
              <section className="space-y-3">
                <p className="text-xs" style={{ color: colors.primary }}>
                  $ cat ./skills.json
                </p>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill._id}
                      className="px-3 py-1 rounded border text-xs"
                      style={{
                        borderColor: `${colors.primary}55`,
                        backgroundColor: `${colors.primary}15`,
                        color: colors.text,
                      }}
                    >
                      {skill.name} <span style={{ color: colors.accent }}>[{skill.proficiencyLevel}]</span>
                    </span>
                  ))}
                </div>
              </section>
            </RevealOnScroll>
          )}

          {showProjects && (
            <RevealOnScroll disabled={disableReveal}>
              <section className="space-y-4">
                <p className="text-xs" style={{ color: colors.primary }}>
                  $ ls -la ./projects
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {projects.map((proj) => (
                    <div
                      key={proj._id}
                      className="rounded-xl border p-4 space-y-3 transition-transform hover:-translate-y-0.5"
                      style={{ backgroundColor: colors.background, borderColor: `${colors.primary}33` }}
                    >
                      {proj.thumbnailUrl && (
                        <img
                          src={proj.thumbnailUrl}
                          alt={proj.title}
                          className="w-full h-36 object-cover rounded-lg border"
                          style={{ borderColor: `${colors.text}18` }}
                        />
                      )}
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-bold text-base" style={{ color: colors.accent }}>
                          ./{proj.slug || proj.title}
                        </h3>
                        {proj.isFeatured && (
                          <span className="text-[11px] px-2 py-0.5 rounded" style={{ backgroundColor: colors.primary, color: '#020617' }}>
                            PINNED
                          </span>
                        )}
                      </div>
                      <p className="text-xs opacity-80 leading-relaxed">{proj.description}</p>
                      {proj.technologies?.length > 0 && (
                        <p className="text-xs" style={{ color: colors.primary }}>
                          stack: [{proj.technologies.join(', ')}]
                        </p>
                      )}
                      <div className="flex gap-4 text-xs pt-1">
                        {proj.githubUrl && (
                          <a
                            href={proj.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={() => onProjectClick?.(proj._id)}
                            className="hover:underline"
                          >
                            [git]
                          </a>
                        )}
                        {proj.liveDemoUrl && (
                          <a
                            href={proj.liveDemoUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={() => onProjectClick?.(proj._id)}
                            className="hover:underline"
                            style={{ color: colors.accent }}
                          >
                            [live_demo ↗]
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </RevealOnScroll>
          )}

          {showExp && (
            <RevealOnScroll disabled={disableReveal}>
              <section className="space-y-3">
                <p className="text-xs" style={{ color: colors.primary }}>
                  $ git log --experience
                </p>
                <div className="space-y-3">
                  {experience.map((exp) => (
                    <div
                      key={exp._id}
                      className="p-4 rounded-xl border-l-2"
                      style={{ backgroundColor: colors.background, borderColor: colors.primary }}
                    >
                      <div className="flex flex-wrap justify-between gap-2 text-xs">
                        <span className="font-bold text-sm">{exp.position} @ {exp.company}</span>
                        <span style={{ color: colors.accent }}>
                          {exp.startDate?.slice(0, 7)}..{exp.isCurrent ? 'HEAD' : exp.endDate?.slice(0, 7) || ''}
                        </span>
                      </div>
                      {exp.description && <p className="text-xs opacity-80 mt-2">{exp.description}</p>}
                    </div>
                  ))}
                </div>
              </section>
            </RevealOnScroll>
          )}

          {showEdu && (
            <RevealOnScroll disabled={disableReveal}>
              <section className="space-y-2">
                <p className="text-xs" style={{ color: colors.primary }}>
                  $ cat ./education.txt
                </p>
                {education.map((edu) => (
                  <p key={edu._id} className="text-xs opacity-85">
                    • {edu.degree} — {edu.institution} ({edu.startDate?.slice(0, 4)})
                  </p>
                ))}
              </section>
            </RevealOnScroll>
          )}

          {showContact && (
            <RevealOnScroll disabled={disableReveal}>
              <section className="pt-4 border-t" style={{ borderColor: `${colors.primary}33` }}>
                {contactSection}
              </section>
            </RevealOnScroll>
          )}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. BENTO GRID: Asymmetric 12-column interlocking bento tiles               */
/* -------------------------------------------------------------------------- */
function BentoGridLayout({
  profile,
  education,
  experience,
  skills,
  projects,
  contactSection,
  onProjectClick,
  disableReveal,
  colors,
  typography,
  activeSocials,
  showAbout,
  showExp,
  showEdu,
  showSkills,
  showProjects,
  showContact,
}) {
  const tileStyle = {
    backgroundColor: colors.surface,
    borderColor: `${colors.text}1a`,
  };

  return (
    <div
      style={{
        backgroundColor: colors.background,
        color: colors.text,
        fontFamily: `${typography.bodyFont}, system-ui, sans-serif`,
      }}
      className="min-h-full p-4 sm:p-8"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-4 auto-rows-min">
        {/* Hero Bento Tile */}
        {showAbout && (
          <div
            className="md:col-span-8 rounded-3xl border p-6 sm:p-8 flex flex-col justify-between gap-6 relative overflow-hidden animate-fade-in-up"
            style={tileStyle}
          >
            <div
              className="pointer-events-none absolute -top-16 -right-16 h-52 w-52 rounded-full blur-3xl opacity-20"
              style={{ backgroundColor: colors.primary }}
            />
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
              {profile?.profilePhotoUrl ? (
                <img
                  src={profile.profilePhotoUrl}
                  alt={profile.fullName}
                  className="h-20 w-20 rounded-2xl object-cover border"
                  style={{ borderColor: colors.primary }}
                />
              ) : (
                <div
                  className="h-20 w-20 rounded-2xl flex items-center justify-center text-2xl font-bold"
                  style={{ backgroundColor: `${colors.primary}22`, color: colors.primary }}
                >
                  {getInitials(profile?.fullName)}
                </div>
              )}
              <div>
                <h1
                  className="text-3xl sm:text-4xl font-extrabold tracking-tight"
                  style={{ fontFamily: `${typography.headingFont}, system-ui, sans-serif` }}
                >
                  {profile?.fullName || 'Portfolio Owner'}
                </h1>
                {profile?.professionalTitle && (
                  <p className="text-base font-medium mt-1" style={{ color: colors.accent }}>
                    {profile.professionalTitle}
                  </p>
                )}
              </div>
            </div>
            {profile?.bio && <p className="text-sm sm:text-base opacity-85 leading-relaxed">{profile.bio}</p>}
          </div>
        )}

        {/* Quick Connect Bento Tile */}
        {showAbout && (
          <div
            className="md:col-span-4 rounded-3xl border p-6 flex flex-col justify-between gap-4"
            style={tileStyle}
          >
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: colors.primary }}>
                Connect
              </span>
              {profile?.location && (
                <p className="text-sm flex items-center gap-2 opacity-85">
                  <MapPin className="h-4 w-4" style={{ color: colors.accent }} />
                  {profile.location}
                </p>
              )}
              {profile?.emailVisible && profile?.publicEmail && (
                <p className="text-sm flex items-center gap-2 opacity-85 truncate">
                  <Mail className="h-4 w-4 shrink-0" style={{ color: colors.accent }} />
                  {profile.publicEmail}
                </p>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {activeSocials.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.key}
                    href={profile.socialLinks[s.key]}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-medium hover:scale-105 transition-transform"
                    style={{ borderColor: `${colors.primary}44`, backgroundColor: `${colors.primary}14` }}
                  >
                    <Icon className="h-3.5 w-3.5" style={{ color: colors.accent }} />
                    {s.label}
                  </a>
                );
              })}
            </div>
          </div>
        )}

        {/* Skills Bento Tile */}
        {showSkills && (
          <RevealOnScroll disabled={disableReveal} className="md:col-span-4">
            <div className="h-full rounded-3xl border p-6 space-y-4" style={tileStyle}>
              <div className="flex items-center gap-2">
                <Code2 className="h-4 w-4" style={{ color: colors.primary }} />
                <h2 className="font-bold text-base">Skills</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill._id}
                    className="text-xs px-2.5 py-1 rounded-lg border font-medium"
                    style={{ borderColor: `${colors.text}1f`, backgroundColor: colors.background }}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          </RevealOnScroll>
        )}

        {/* Projects Bento Tiles (Featured = 8 cols, others = 4 or 6 cols) */}
        {showProjects &&
          projects.map((proj, idx) => (
            <RevealOnScroll
              key={proj._id}
              disabled={disableReveal}
              className={idx === 0 || proj.isFeatured ? 'md:col-span-8' : 'md:col-span-6'}
            >
              <article
                className="h-full group rounded-3xl border overflow-hidden flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
                style={tileStyle}
              >
                <div>
                  {proj.thumbnailUrl && (
                    <div className="h-44 overflow-hidden border-b" style={{ borderColor: `${colors.text}14` }}>
                      <img
                        src={proj.thumbnailUrl}
                        alt={proj.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}
                  <div className="p-6 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-lg font-bold">{proj.title}</h3>
                      {proj.isFeatured && (
                        <span
                          className="text-[11px] px-2.5 py-0.5 rounded-full font-semibold"
                          style={{ backgroundColor: colors.primary, color: '#ffffff' }}
                        >
                          Featured
                        </span>
                      )}
                    </div>
                    <p className="text-sm opacity-80 leading-relaxed">{proj.description}</p>
                    {proj.technologies?.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {proj.technologies.map((t) => (
                          <span
                            key={t}
                            className="text-xs px-2 py-0.5 rounded-md"
                            style={{ backgroundColor: `${colors.accent}20`, color: colors.accent }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                {(proj.githubUrl || proj.liveDemoUrl) && (
                  <div className="px-6 pb-5 flex items-center gap-4 text-xs font-semibold">
                    {proj.githubUrl && (
                      <a href={proj.githubUrl} target="_blank" rel="noreferrer" onClick={() => onProjectClick?.(proj._id)}>
                        Code ↗
                      </a>
                    )}
                    {proj.liveDemoUrl && (
                      <a
                        href={proj.liveDemoUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => onProjectClick?.(proj._id)}
                        style={{ color: colors.accent }}
                      >
                        Live Demo ↗
                      </a>
                    )}
                  </div>
                )}
              </article>
            </RevealOnScroll>
          ))}

        {/* Experience Bento Tile */}
        {showExp && (
          <RevealOnScroll disabled={disableReveal} className="md:col-span-6">
            <div className="h-full rounded-3xl border p-6 space-y-4" style={tileStyle}>
              <div className="flex items-center gap-2">
                <Briefcase className="h-4 w-4" style={{ color: colors.primary }} />
                <h2 className="font-bold text-base">Experience</h2>
              </div>
              <div className="space-y-4">
                {experience.map((exp) => (
                  <div key={exp._id} className="border-l-2 pl-3" style={{ borderColor: colors.primary }}>
                    <h3 className="font-semibold text-sm">{exp.position}</h3>
                    <p className="text-xs opacity-75">
                      {exp.company} · {exp.startDate?.slice(0, 4)} — {exp.isCurrent ? 'Present' : exp.endDate?.slice(0, 4)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </RevealOnScroll>
        )}

        {/* Education Bento Tile */}
        {showEdu && (
          <RevealOnScroll disabled={disableReveal} className="md:col-span-6">
            <div className="h-full rounded-3xl border p-6 space-y-4" style={tileStyle}>
              <div className="flex items-center gap-2">
                <GraduationCap className="h-4 w-4" style={{ color: colors.primary }} />
                <h2 className="font-bold text-base">Education</h2>
              </div>
              <div className="space-y-3">
                {education.map((edu) => (
                  <div key={edu._id}>
                    <h3 className="font-semibold text-sm">{edu.degree}</h3>
                    <p className="text-xs opacity-75">{edu.institution}</p>
                  </div>
                ))}
              </div>
            </div>
          </RevealOnScroll>
        )}

        {/* Contact Bento Tile */}
        {showContact && (
          <RevealOnScroll disabled={disableReveal} className="md:col-span-12">
            <div className="rounded-3xl border p-6 sm:p-8" style={tileStyle}>
              {contactSection}
            </div>
          </RevealOnScroll>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. CREATIVE GALLERY: Showcase-first visual gallery + oversized typography  */
/* -------------------------------------------------------------------------- */
function CreativeGalleryLayout({
  profile,
  education,
  experience,
  skills,
  projects,
  contactSection,
  onProjectClick,
  disableReveal,
  colors,
  typography,
  activeSocials,
  showAbout,
  showExp,
  showEdu,
  showSkills,
  showProjects,
  showContact,
}) {
  return (
    <div
      style={{
        backgroundColor: colors.background,
        color: colors.text,
        fontFamily: `${typography.bodyFont}, system-ui, sans-serif`,
      }}
      className="min-h-full py-12 px-6"
    >
      <div className="max-w-5xl mx-auto space-y-16">
        {showAbout && (
          <header className="space-y-6 text-center max-w-3xl mx-auto animate-fade-in-up">
            {profile?.profilePhotoUrl && (
              <img
                src={profile.profilePhotoUrl}
                alt={profile.fullName}
                className="h-24 w-24 rounded-full object-cover mx-auto border-4 shadow-xl"
                style={{ borderColor: colors.primary }}
              />
            )}
            <h1
              className="text-4xl sm:text-6xl font-black tracking-tight leading-none"
              style={{ fontFamily: `${typography.headingFont}, serif` }}
            >
              {profile?.fullName || 'Creator'}
            </h1>
            {profile?.professionalTitle && (
              <p className="text-xl font-medium" style={{ color: colors.primary }}>
                {profile.professionalTitle}
              </p>
            )}
            {profile?.bio && <p className="text-base opacity-80 leading-relaxed">{profile.bio}</p>}
            <div className="flex flex-wrap justify-center gap-3">
              {activeSocials.map((s) => (
                <a
                  key={s.key}
                  href={profile.socialLinks[s.key]}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-1.5 rounded-full text-xs font-semibold border"
                  style={{ borderColor: `${colors.primary}55`, color: colors.primary }}
                >
                  {s.label}
                </a>
              ))}
            </div>
          </header>
        )}

        {showProjects && (
          <RevealOnScroll disabled={disableReveal}>
            <section className="space-y-6">
              <h2
                className="text-2xl font-bold text-center"
                style={{ fontFamily: `${typography.headingFont}, serif` }}
              >
                Portfolio Showcase
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {projects.map((proj) => (
                  <article
                    key={proj._id}
                    className="group rounded-3xl overflow-hidden border shadow-lg transition-transform hover:-translate-y-1"
                    style={{ backgroundColor: colors.surface, borderColor: `${colors.text}18` }}
                  >
                    <div className="h-60 overflow-hidden relative">
                      {proj.thumbnailUrl ? (
                        <img
                          src={proj.thumbnailUrl}
                          alt={proj.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div
                          className="w-full h-full flex items-center justify-center text-3xl font-black"
                          style={{ background: `linear-gradient(135deg, ${colors.primary}33, ${colors.accent}33)` }}
                        >
                          {proj.title}
                        </div>
                      )}
                    </div>
                    <div className="p-6 space-y-3">
                      <h3 className="text-xl font-bold" style={{ fontFamily: `${typography.headingFont}, serif` }}>
                        {proj.title}
                      </h3>
                      <p className="text-sm opacity-80">{proj.description}</p>
                      {proj.liveDemoUrl && (
                        <a
                          href={proj.liveDemoUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={() => onProjectClick?.(proj._id)}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold"
                          style={{ color: colors.primary }}
                        >
                          Explore Project <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </RevealOnScroll>
        )}

        {(showExp || showEdu || showSkills) && (
          <RevealOnScroll disabled={disableReveal}>
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {showExp && (
                <div className="p-6 rounded-2xl border space-y-3" style={{ backgroundColor: colors.surface, borderColor: `${colors.text}18` }}>
                  <h3 className="font-bold">Experience</h3>
                  {experience.map((e) => (
                    <div key={e._id} className="text-sm">
                      <p className="font-medium">{e.position}</p>
                      <p className="text-xs opacity-70">{e.company}</p>
                    </div>
                  ))}
                </div>
              )}
              {showEdu && (
                <div className="p-6 rounded-2xl border space-y-3" style={{ backgroundColor: colors.surface, borderColor: `${colors.text}18` }}>
                  <h3 className="font-bold">Education</h3>
                  {education.map((e) => (
                    <div key={e._id} className="text-sm">
                      <p className="font-medium">{e.degree}</p>
                      <p className="text-xs opacity-70">{e.institution}</p>
                    </div>
                  ))}
                </div>
              )}
              {showSkills && (
                <div className="p-6 rounded-2xl border space-y-3" style={{ backgroundColor: colors.surface, borderColor: `${colors.text}18` }}>
                  <h3 className="font-bold">Capabilities</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {skills.map((s) => (
                      <span key={s._id} className="text-xs px-2.5 py-1 rounded-full" style={{ backgroundColor: `${colors.primary}20`, color: colors.primary }}>
                        {s.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </section>
          </RevealOnScroll>
        )}

        {showContact && (
          <RevealOnScroll disabled={disableReveal}>
            <section className="p-8 rounded-3xl border" style={{ backgroundColor: colors.surface, borderColor: `${colors.text}18` }}>
              {contactSection}
            </section>
          </RevealOnScroll>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. MODERN SIDEBAR: 2-column sticky left sidebar + scrollable main content  */
/* -------------------------------------------------------------------------- */
function ModernSidebarLayout({
  profile,
  education,
  experience,
  skills,
  projects,
  contactSection,
  onProjectClick,
  disableReveal,
  colors,
  typography,
  activeSocials,
  showAbout,
  showExp,
  showEdu,
  showSkills,
  showProjects,
  showContact,
}) {
  const surfaceStyle = {
    backgroundColor: colors.surface,
    borderColor: `${colors.text}1f`,
  };

  return (
    <div
      style={{
        backgroundColor: colors.background,
        color: colors.text,
        fontFamily: `${typography.bodyFont}, system-ui, sans-serif`,
      }}
      className="min-h-full p-5 sm:p-10"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8 items-start">
        {/* Sticky Left Sidebar */}
        {showAbout && (
          <aside className="lg:sticky lg:top-8 rounded-2xl border p-6 space-y-5" style={surfaceStyle}>
            <div className="flex items-center gap-4 lg:flex-col lg:items-start">
              {profile?.profilePhotoUrl ? (
                <img
                  src={profile.profilePhotoUrl}
                  alt={profile.fullName}
                  className="h-20 w-20 lg:h-24 lg:w-24 rounded-2xl object-cover border-2"
                  style={{ borderColor: colors.primary }}
                />
              ) : (
                <div
                  className="h-20 w-20 rounded-2xl flex items-center justify-center text-2xl font-bold"
                  style={{ backgroundColor: `${colors.primary}25`, color: colors.primary }}
                >
                  {getInitials(profile?.fullName)}
                </div>
              )}
              <div>
                <h1
                  className="text-2xl font-bold tracking-tight"
                  style={{ fontFamily: `${typography.headingFont}, system-ui, sans-serif` }}
                >
                  {profile?.fullName || 'Portfolio Owner'}
                </h1>
                {profile?.professionalTitle && (
                  <p className="text-sm font-medium mt-1" style={{ color: colors.primary }}>
                    {profile.professionalTitle}
                  </p>
                )}
              </div>
            </div>

            {profile?.bio && <p className="text-sm opacity-80 leading-relaxed whitespace-pre-line">{profile.bio}</p>}

            <div className="space-y-2 text-xs opacity-80">
              {profile?.location && (
                <p className="flex items-center gap-2">
                  <MapPin className="h-3.5 w-3.5" style={{ color: colors.accent }} />
                  {profile.location}
                </p>
              )}
              {profile?.emailVisible && profile?.publicEmail && (
                <p className="flex items-center gap-2 truncate">
                  <Mail className="h-3.5 w-3.5" style={{ color: colors.accent }} />
                  {profile.publicEmail}
                </p>
              )}
              {profile?.phoneVisible && profile?.phone && (
                <p className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5" style={{ color: colors.accent }} />
                  {profile.phone}
                </p>
              )}
            </div>

            {activeSocials.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-2 border-t" style={{ borderColor: `${colors.text}14` }}>
                {activeSocials.map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.key}
                      href={profile.socialLinks[s.key]}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-lg border hover:scale-105 transition-transform"
                      style={{ borderColor: `${colors.text}1f` }}
                      aria-label={s.label}
                    >
                      <Icon className="h-4 w-4" style={{ color: colors.accent }} />
                    </a>
                  );
                })}
              </div>
            )}
          </aside>
        )}

        {/* Scrollable Right Content */}
        <main className="space-y-10 min-w-0">
          {showProjects && (
            <RevealOnScroll disabled={disableReveal}>
              <section className="space-y-4">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <FolderGit2 className="h-5 w-5" style={{ color: colors.primary }} />
                  Projects
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {projects.map((proj) => (
                    <article key={proj._id} className="rounded-2xl border overflow-hidden flex flex-col justify-between" style={surfaceStyle}>
                      <div>
                        {proj.thumbnailUrl && (
                          <img src={proj.thumbnailUrl} alt={proj.title} className="w-full h-40 object-cover" />
                        )}
                        <div className="p-5 space-y-2">
                          <h3 className="font-bold text-base">{proj.title}</h3>
                          <p className="text-sm opacity-80">{proj.description}</p>
                        </div>
                      </div>
                      {(proj.githubUrl || proj.liveDemoUrl) && (
                        <div className="px-5 pb-4 flex gap-4 text-xs font-semibold">
                          {proj.githubUrl && (
                            <a href={proj.githubUrl} target="_blank" rel="noreferrer" onClick={() => onProjectClick?.(proj._id)}>
                              Code ↗
                            </a>
                          )}
                          {proj.liveDemoUrl && (
                            <a
                              href={proj.liveDemoUrl}
                              target="_blank"
                              rel="noreferrer"
                              onClick={() => onProjectClick?.(proj._id)}
                              style={{ color: colors.accent }}
                            >
                              Live Demo ↗
                            </a>
                          )}
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            </RevealOnScroll>
          )}

          {showExp && (
            <RevealOnScroll disabled={disableReveal}>
              <section className="space-y-4">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <Briefcase className="h-5 w-5" style={{ color: colors.primary }} />
                  Experience
                </h2>
                <div className="space-y-3">
                  {experience.map((exp) => (
                    <div key={exp._id} className="p-5 rounded-2xl border" style={surfaceStyle}>
                      <div className="flex flex-wrap justify-between gap-2">
                        <h3 className="font-semibold">{exp.position} · {exp.company}</h3>
                        <span className="text-xs opacity-70">
                          {exp.startDate?.slice(0, 7)} — {exp.isCurrent ? 'Present' : exp.endDate?.slice(0, 7)}
                        </span>
                      </div>
                      {exp.description && <p className="text-sm opacity-80 mt-2">{exp.description}</p>}
                    </div>
                  ))}
                </div>
              </section>
            </RevealOnScroll>
          )}

          {showSkills && (
            <RevealOnScroll disabled={disableReveal}>
              <section className="space-y-4">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <Terminal className="h-5 w-5" style={{ color: colors.primary }} />
                  Skills
                </h2>
                <div className="flex flex-wrap gap-2">
                  {skills.map((s) => (
                    <span key={s._id} className="px-3 py-1.5 rounded-lg border text-xs font-medium" style={surfaceStyle}>
                      {s.name} · <span style={{ color: colors.accent }}>{s.proficiencyLevel}</span>
                    </span>
                  ))}
                </div>
              </section>
            </RevealOnScroll>
          )}

          {showEdu && (
            <RevealOnScroll disabled={disableReveal}>
              <section className="space-y-3">
                <h2 className="text-xl font-bold flex items-center gap-2">
                  <GraduationCap className="h-5 w-5" style={{ color: colors.primary }} />
                  Education
                </h2>
                {education.map((edu) => (
                  <div key={edu._id} className="p-4 rounded-xl border" style={surfaceStyle}>
                    <p className="font-semibold text-sm">{edu.degree}</p>
                    <p className="text-xs opacity-75">{edu.institution}</p>
                  </div>
                ))}
              </section>
            </RevealOnScroll>
          )}

          {showContact && (
            <RevealOnScroll disabled={disableReveal}>
              <section className="p-6 rounded-2xl border" style={surfaceStyle}>
                {contactSection}
              </section>
            </RevealOnScroll>
          )}
        </main>
      </div>
    </div>
  );
}
