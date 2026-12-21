import { useEffect, useRef, useState } from 'react';
import {
  Briefcase,
  Code2,
  ExternalLink,
  Github,
  Globe,
  GraduationCap,
  Languages,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Sparkles,
  Twitter,
  Youtube,
} from 'lucide-react';

const PROFICIENCY_LEVELS = {
  Beginner: 1,
  Intermediate: 2,
  Advanced: 3,
  Expert: 4,
};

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
      { threshold: 0.12 },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [visible]);

  if (disabled) {
    return <div className={className}>{children}</div>;
  }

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

  const isMinimal = themeSlug === 'minimal';
  const isDeveloper = themeSlug === 'developer';
  const isCreative = themeSlug === 'creative';
  const isBento = themeSlug === 'bento-grid';

  const containerStyle = {
    backgroundColor: colors.background,
    color: colors.text,
    fontFamily: `${typography.bodyFont}, system-ui, sans-serif`,
  };

  const surfaceStyle = {
    backgroundColor: colors.surface,
    borderColor: `${colors.text}1f`,
  };

  const headingStyle = {
    fontFamily: isDeveloper
      ? 'JetBrains Mono, monospace'
      : `${typography.headingFont}, system-ui, sans-serif`,
  };

  const activeSocials = SOCIAL_META.filter((item) => profile?.socialLinks?.[item.key]);

  const groupedSkills = skills.reduce((acc, skill) => {
    const category = skill.category || 'Technical';
    if (!acc[category]) acc[category] = [];
    acc[category].push(skill);
    return acc;
  }, {});

  const visibleNavSections = sectionOrder.filter((key) => {
    if (visibility[key] === false) return false;
    if (key === 'experience' && experience.length === 0) return false;
    if (key === 'education' && education.length === 0) return false;
    if (key === 'skills' && skills.length === 0) return false;
    if (key === 'projects' && projects.length === 0) return false;
    if (key === 'contact' && !contactSection) return false;
    return true;
  });

  const renderSection = (key) => {
    if (visibility[key] === false) return null;

    if (key === 'about') {
      const initials = (profile?.fullName || 'PH')
        .split(' ')
        .map((part) => part[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();

      return (
        <section id="about" key="about" className={`relative ${isMinimal ? 'pt-14 pb-12' : 'pt-12 pb-14'} border-b`} style={{ borderColor: `${colors.text}18` }}>
          {!isMinimal && (
            <>
              <div
                className="pointer-events-none absolute -top-12 -left-16 h-64 w-64 rounded-full blur-3xl opacity-20 animate-float-slow"
                style={{ backgroundColor: colors.primary }}
              />
              <div
                className="pointer-events-none absolute top-10 right-0 h-52 w-52 rounded-full blur-3xl opacity-15 animate-float-slow"
                style={{ backgroundColor: colors.accent, animationDelay: '2s' }}
              />
            </>
          )}

          <div className="relative flex flex-col md:flex-row items-start md:items-center gap-7 animate-fade-in-up">
            <div
              className="p-1 rounded-3xl shrink-0 shadow-xl transition-transform duration-300 hover:scale-[1.03]"
              style={{
                background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent})`,
              }}
            >
              {profile?.profilePhotoUrl ? (
                <img
                  src={profile.profilePhotoUrl}
                  alt={profile.fullName}
                  className="h-28 w-28 sm:h-32 sm:w-32 rounded-[20px] object-cover"
                  style={{ backgroundColor: colors.surface }}
                />
              ) : (
                <div
                  className="h-28 w-28 sm:h-32 sm:w-32 rounded-[20px] flex items-center justify-center text-3xl font-bold"
                  style={{ backgroundColor: colors.surface, color: colors.primary }}
                >
                  {initials}
                </div>
              )}
            </div>

            <div className="space-y-3 flex-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium border"
                style={{
                  borderColor: `${colors.primary}44`,
                  backgroundColor: `${colors.primary}18`,
                  color: colors.accent,
                }}
              >
                <span className="relative flex h-2 w-2">
                  <span
                    className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
                    style={{ backgroundColor: colors.accent }}
                  />
                  <span
                    className="relative inline-flex rounded-full h-2 w-2"
                    style={{ backgroundColor: colors.accent }}
                  />
                </span>
                {isDeveloper ? `~/portfolio/@${profile?.username}` : `@${profile?.username || 'portfolio'}`}
              </div>

              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight" style={headingStyle}>
                {profile?.fullName || 'Portfolio Owner'}
              </h1>

              {profile?.professionalTitle && (
                <p className="text-lg sm:text-xl font-semibold" style={{ color: colors.primary }}>
                  {profile.professionalTitle}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm opacity-80 pt-1">
                {profile?.location && (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4" style={{ color: colors.accent }} />
                    {profile.location}
                  </span>
                )}
                {profile?.website && (
                  <a
                    href={profile.website}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:underline underline-offset-4"
                  >
                    <Globe className="h-4 w-4" style={{ color: colors.accent }} />
                    Website
                  </a>
                )}
                {profile?.emailVisible && profile?.publicEmail && (
                  <a href={`mailto:${profile.publicEmail}`} className="inline-flex items-center gap-1.5 hover:underline">
                    <Mail className="h-4 w-4" style={{ color: colors.accent }} />
                    {profile.publicEmail}
                  </a>
                )}
                {profile?.phoneVisible && profile?.phone && (
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="h-4 w-4" style={{ color: colors.accent }} />
                    {profile.phone}
                  </span>
                )}
              </div>

              {(activeSocials.length > 0 || profile?.languages?.length > 0) && (
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  {activeSocials.map((item) => {
                    const Icon = item.icon;
                    return (
                      <a
                        key={item.key}
                        href={profile.socialLinks[item.key]}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium transition-transform hover:-translate-y-0.5"
                        style={surfaceStyle}
                      >
                        <Icon className="h-3.5 w-3.5" style={{ color: colors.primary }} />
                        {item.label}
                      </a>
                    );
                  })}
                  {profile?.languages?.map((lang, idx) => (
                    <span
                      key={`${lang.name}-${idx}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs opacity-85"
                      style={surfaceStyle}
                    >
                      <Languages className="h-3.5 w-3.5" style={{ color: colors.accent }} />
                      {lang.name} · {lang.proficiency}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {profile?.bio && (
            <div
              className="mt-8 p-5 sm:p-6 rounded-2xl border text-base leading-relaxed opacity-95 whitespace-pre-line"
              style={surfaceStyle}
            >
              {profile.bio}
            </div>
          )}
        </section>
      );
    }

    if (key === 'experience' && experience.length > 0) {
      return (
        <RevealOnScroll key="experience" disabled={disableReveal}>
          <section id="experience" className="py-12 border-b" style={{ borderColor: `${colors.text}18` }}>
            <div className="flex items-center gap-2.5 mb-7">
              <Briefcase className="h-5 w-5" style={{ color: colors.primary }} />
              <h2 className="text-2xl font-bold tracking-tight" style={headingStyle}>
                {isDeveloper ? '$ cat experience.log' : 'Experience'}
              </h2>
            </div>
            <div className="relative pl-6 space-y-6 before:content-[''] before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-px before:bg-current/15">
              {experience.map((exp) => (
                <div key={exp._id} className="relative p-5 sm:p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg" style={surfaceStyle}>
                  <span
                    className="absolute -left-[25px] top-7 h-3.5 w-3.5 rounded-full border-2 shadow-sm"
                    style={{ backgroundColor: colors.primary, borderColor: colors.background }}
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-semibold">{exp.position}</h3>
                    <span
                      className="text-xs px-2.5 py-1 rounded-full font-medium"
                      style={{ backgroundColor: `${colors.primary}1a`, color: colors.primary }}
                    >
                      {exp.startDate?.slice(0, 7)} — {exp.isCurrent ? 'Present' : exp.endDate?.slice(0, 7) || ''}
                    </span>
                  </div>
                  <p className="text-sm font-medium mt-1 opacity-85">
                    {exp.company}
                    {exp.employmentType ? ` · ${exp.employmentType}` : ''}
                    {exp.location ? ` · ${exp.location}` : ''}
                  </p>
                  {exp.description && (
                    <p className="mt-3 text-sm leading-relaxed opacity-85 whitespace-pre-line">{exp.description}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        </RevealOnScroll>
      );
    }

    if (key === 'education' && education.length > 0) {
      return (
        <RevealOnScroll key="education" disabled={disableReveal}>
          <section id="education" className="py-12 border-b" style={{ borderColor: `${colors.text}18` }}>
            <div className="flex items-center gap-2.5 mb-7">
              <GraduationCap className="h-5 w-5" style={{ color: colors.primary }} />
              <h2 className="text-2xl font-bold tracking-tight" style={headingStyle}>
                {isDeveloper ? '$ cat education.log' : 'Education'}
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {education.map((edu) => (
                <div key={edu._id} className="p-5 sm:p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg" style={surfaceStyle}>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-lg font-semibold leading-snug">
                      {edu.degree}
                      {edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ''}
                    </h3>
                    <span className="text-xs opacity-70 shrink-0">
                      {edu.startDate?.slice(0, 4)} — {edu.isCurrent ? 'Now' : edu.endDate?.slice(0, 4) || ''}
                    </span>
                  </div>
                  <p className="text-sm font-medium mt-1" style={{ color: colors.primary }}>
                    {edu.institution}
                  </p>
                  {edu.description && <p className="mt-2.5 text-sm opacity-85 leading-relaxed">{edu.description}</p>}
                </div>
              ))}
            </div>
          </section>
        </RevealOnScroll>
      );
    }

    if (key === 'skills' && skills.length > 0) {
      return (
        <RevealOnScroll key="skills" disabled={disableReveal}>
          <section id="skills" className="py-12 border-b" style={{ borderColor: `${colors.text}18` }}>
            <div className="flex items-center gap-2.5 mb-7">
              <Code2 className="h-5 w-5" style={{ color: colors.primary }} />
              <h2 className="text-2xl font-bold tracking-tight" style={headingStyle}>
                {isDeveloper ? '$ ls ./skills' : 'Skills & Expertise'}
              </h2>
            </div>
            {isBento ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {Object.entries(groupedSkills).map(([category, catSkills], idx) => (
                  <div
                    key={category}
                    className={`p-5 rounded-2xl border space-y-3 ${idx === 0 ? 'md:col-span-2' : 'md:col-span-1'}`}
                    style={surfaceStyle}
                  >
                    <h3 className="text-xs font-semibold uppercase tracking-wider" style={{ color: colors.accent }}>
                      {category}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {catSkills.map((skill) => (
                        <span
                          key={skill._id}
                          className="text-xs px-3 py-1.5 rounded-lg border font-medium"
                          style={{ borderColor: `${colors.primary}33`, backgroundColor: `${colors.primary}14` }}
                        >
                          {skill.name} · <span className="opacity-75">{skill.proficiencyLevel}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-6">
                {Object.entries(groupedSkills).map(([category, catSkills]) => (
                  <div key={category}>
                    <h3 className="text-xs font-semibold uppercase tracking-wider opacity-65 mb-3">{category}</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {catSkills.map((skill) => {
                        const level = PROFICIENCY_LEVELS[skill.proficiencyLevel] || 2;
                        return (
                          <div
                            key={skill._id}
                            className="p-4 rounded-xl border flex items-center justify-between gap-3 transition-transform duration-200 hover:-translate-y-0.5"
                            style={surfaceStyle}
                          >
                            <div>
                              <p className="font-medium text-sm">{skill.name}</p>
                              <p className="text-xs opacity-70 mt-0.5">
                                {skill.proficiencyLevel}
                                {skill.yearsOfExperience ? ` · ${skill.yearsOfExperience}y` : ''}
                              </p>
                            </div>
                            <div className="flex items-center gap-1" aria-label={skill.proficiencyLevel}>
                              {[1, 2, 3, 4].map((dot) => (
                                <span
                                  key={dot}
                                  className="h-2 w-2 rounded-full transition-transform duration-200"
                                  style={{
                                    backgroundColor: dot <= level ? colors.accent : `${colors.text}22`,
                                  }}
                                />
                              ))}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </RevealOnScroll>
      );
    }

    if (key === 'projects' && projects.length > 0) {
      return (
        <RevealOnScroll key="projects" disabled={disableReveal}>
          <section id="projects" className="py-12 border-b" style={{ borderColor: `${colors.text}18` }}>
            <div className="flex items-center gap-2.5 mb-7">
              <Sparkles className="h-5 w-5" style={{ color: colors.primary }} />
              <h2 className="text-2xl font-bold tracking-tight" style={headingStyle}>
                {isDeveloper ? '$ ls -la ./projects' : 'Featured Projects'}
              </h2>
            </div>
            <div className={`grid grid-cols-1 ${isBento ? 'md:grid-cols-3 gap-5' : isCreative ? 'md:grid-cols-2 gap-6' : 'md:grid-cols-2 gap-5'}`}>
              {projects.map((proj, idx) => (
                <article
                  key={proj._id}
                  className={`group rounded-2xl border overflow-hidden flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl ${
                    isBento && (proj.isFeatured || idx === 0) ? 'md:col-span-2' : ''
                  }`}
                  style={surfaceStyle}
                >
                  <div>
                    <div className="relative h-44 w-full overflow-hidden border-b" style={{ borderColor: `${colors.text}14` }}>
                      {proj.thumbnailUrl ? (
                        <img
                          src={proj.thumbnailUrl}
                          alt={proj.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div
                          className="w-full h-full flex items-center justify-center text-2xl font-bold opacity-80 transition-transform duration-500 group-hover:scale-105"
                          style={{
                            background: `linear-gradient(135deg, ${colors.primary}28, ${colors.accent}22)`,
                            color: colors.primary,
                          }}
                        >
                          {proj.title?.slice(0, 2).toUpperCase()}
                        </div>
                      )}
                      {proj.isFeatured && (
                        <span
                          className="absolute top-3 right-3 text-[11px] font-semibold px-2.5 py-0.5 rounded-full shadow"
                          style={{ backgroundColor: colors.primary, color: '#ffffff' }}
                        >
                          Featured
                        </span>
                      )}
                    </div>

                    <div className="p-5">
                      <h3 className="text-lg font-semibold">{proj.title}</h3>
                      <p className="mt-2 text-sm opacity-85 leading-relaxed">{proj.description}</p>
                      {proj.technologies?.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-4">
                          {proj.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="text-xs px-2.5 py-0.5 rounded-md font-medium"
                              style={{ backgroundColor: `${colors.primary}20`, color: colors.accent }}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {(proj.githubUrl || proj.liveDemoUrl) && (
                    <div
                      className="px-5 py-3.5 border-t flex items-center gap-4 text-sm font-medium"
                      style={{ borderColor: `${colors.text}14` }}
                    >
                      {proj.githubUrl && (
                        <a
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={() => onProjectClick?.(proj._id)}
                          className="inline-flex items-center gap-1.5 opacity-85 hover:opacity-100 transition-opacity"
                        >
                          <Github className="h-4 w-4" /> Code
                        </a>
                      )}
                      {proj.liveDemoUrl && (
                        <a
                          href={proj.liveDemoUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={() => onProjectClick?.(proj._id)}
                          className="inline-flex items-center gap-1.5 hover:underline transition-transform group-hover:translate-x-0.5"
                          style={{ color: colors.accent }}
                        >
                          <ExternalLink className="h-4 w-4" /> Live Demo
                        </a>
                      )}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>
        </RevealOnScroll>
      );
    }

    if (key === 'contact' && contactSection) {
      return (
        <RevealOnScroll key="contact">
          <section id="contact" className="py-12">
            <div className="p-6 sm:p-8 rounded-2xl border" style={surfaceStyle}>
              {contactSection}
            </div>
          </section>
        </RevealOnScroll>
      );
    }

    return null;
  };

  return (
    <div style={containerStyle} className="min-h-full">
      <header
        className="sticky top-0 z-20 backdrop-blur-md border-b"
        style={{ backgroundColor: `${colors.background}d9`, borderColor: `${colors.text}14` }}
      >
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between gap-4">
          <a href="#about" className="font-semibold text-sm truncate" style={headingStyle}>
            {profile?.fullName || `@${profile?.username}`}
          </a>
          <nav className="hidden sm:flex items-center gap-5 text-xs font-medium opacity-80">
            {visibleNavSections.map((sec) => (
              <a key={sec} href={`#${sec}`} className="capitalize hover:opacity-100 transition-opacity">
                {sec}
              </a>
            ))}
          </nav>
          {contactSection && (
            <a
              href="#contact"
              className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white shrink-0"
              style={{ backgroundColor: colors.primary }}
            >
              Contact
            </a>
          )}
        </div>
      </header>

      <div className={`${isMinimal ? 'max-w-3xl' : 'max-w-5xl'} mx-auto px-6 py-4`}>
        {sectionOrder.map((sectionKey) => renderSection(sectionKey))}
      </div>

      <footer className="border-t py-6 text-center text-xs opacity-60" style={{ borderColor: `${colors.text}14` }}>
        {profile?.fullName || `@${profile?.username}`} · Powered by PortfolioHub
      </footer>
    </div>
  );
}
