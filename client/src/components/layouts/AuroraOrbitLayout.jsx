import {
  ArrowRight,
  Award,
  Briefcase,
  Calendar,
  Code2,
  Database,
  ExternalLink,
  Globe,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Monitor,
  Phone,
  Server,
  Sparkles,
} from 'lucide-react';
import { GitHubIcon } from '../icons/SocialIcons.jsx';
import { RevealOnScroll, getContrastText, getInitials } from './layoutUtils.jsx';

const ORBIT_ICONS = [
  { Icon: Monitor, pos: 'top-2 left-6' },
  { Icon: Layers, pos: 'top-10 -right-2' },
  { Icon: Globe, pos: 'top-1/2 -left-4 -translate-y-1/2' },
  { Icon: Database, pos: 'top-1/2 -right-4 -translate-y-1/2' },
  { Icon: Code2, pos: 'bottom-10 -left-2' },
  { Icon: Server, pos: 'bottom-2 right-6' },
];

const SKILL_CATEGORY_STYLES = [
  { bg: 'rgba(59, 130, 246, 0.16)', color: '#60a5fa', border: 'rgba(59, 130, 246, 0.30)' },
  { bg: 'rgba(16, 185, 129, 0.16)', color: '#34d399', border: 'rgba(16, 185, 129, 0.30)' },
  { bg: 'rgba(245, 158, 11, 0.16)', color: '#fbbf24', border: 'rgba(245, 158, 11, 0.30)' },
  { bg: 'rgba(139, 92, 246, 0.16)', color: '#a78bfa', border: 'rgba(139, 92, 246, 0.30)' },
  { bg: 'rgba(244, 63, 94, 0.16)', color: '#fb7185', border: 'rgba(244, 63, 94, 0.30)' },
  { bg: 'rgba(6, 182, 212, 0.16)', color: '#22d3ee', border: 'rgba(6, 182, 212, 0.30)' },
];

const PROJECT_ACCENTS = ['#38bdf8', '#818cf8', '#34d399', '#a78bfa', '#60a5fa', '#22d3ee'];

function formatDateRange(startDate, endDate, isCurrent) {
  if (!startDate) return '';
  const start = new Date(startDate).getFullYear();
  if (isCurrent) return `${start} — Present`;
  if (!endDate) return `${start}`;
  return `${start} — ${new Date(endDate).getFullYear()}`;
}

export function AuroraOrbitLayout({
  profile,
  education,
  experience,
  skills,
  certificates = [],
  projects,
  contactSection,
  onProjectClick,
  disableReveal = false,
  colors,
  typography,
  sectionOrder = ['about', 'experience', 'education', 'skills', 'certificates', 'projects', 'contact'],
  activeSocials = [],
  showAbout,
  showExp,
  showEdu,
  showSkills,
  showCerts,
  showProjects,
  showContact,
}) {
  const isLight = getContrastText(colors.background) === '#0f172a';
  const glassStyle = {
    backgroundColor: isLight ? 'rgba(255, 255, 255, 0.82)' : `${colors.surface}e6`,
    borderColor: isLight ? 'rgba(15, 23, 42, 0.10)' : 'rgba(255, 255, 255, 0.10)',
    backdropFilter: 'blur(20px)',
  };
  const subtleBorder = isLight ? 'rgba(15, 23, 42, 0.10)' : 'rgba(255, 255, 255, 0.10)';
  const primaryTextContrast = getContrastText(colors.primary);
  const gradientTextStyle = {
    backgroundImage: `linear-gradient(110deg, ${colors.accent} 0%, ${colors.primary} 52%, #a5b4fc 100%)`,
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  };
  const gradientBgStyle = {
    backgroundImage: `linear-gradient(to right, ${colors.primary}, ${colors.accent})`,
    color: primaryTextContrast,
  };

  const navItems = [
    showAbout && { id: 'aurora-about', label: 'Home' },
    showSkills && { id: 'aurora-skills', label: 'Skills' },
    showExp && { id: 'aurora-experience', label: 'Experience' },
    showEdu && { id: 'aurora-education', label: 'Education' },
    showCerts && { id: 'aurora-certificates', label: 'Certificates' },
    showProjects && { id: 'aurora-projects', label: 'Projects' },
    showContact && { id: 'aurora-contact', label: 'Contact' },
  ].filter(Boolean);

  const skillGroups = skills.reduce((acc, skill) => {
    const cat = skill.category?.trim() || 'Core Technologies';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(skill);
    return acc;
  }, {});

  const renderSection = (key) => {
    if (key === 'about' && showAbout) {
      return (
        <section id="aurora-about" key="about" className="pt-8 pb-12 sm:pt-12 sm:pb-16 space-y-10">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div className="space-y-5 text-center lg:text-left">
              <div className="flex justify-center lg:justify-start">
                <span
                  className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider border"
                  style={{
                    backgroundColor: `${colors.primary}1a`,
                    borderColor: `${colors.primary}38`,
                    color: colors.accent,
                  }}
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  Hello, I&apos;m
                </span>
              </div>

              <h1
                className="text-4xl sm:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight leading-[1.08]"
                style={{
                  fontFamily: `${typography.headingFont}, system-ui, sans-serif`,
                  ...gradientTextStyle,
                }}
              >
                {profile?.fullName || 'Portfolio Owner'}
              </h1>

              {profile?.professionalTitle && (
                <p className="text-lg sm:text-xl font-medium opacity-85">{profile.professionalTitle}</p>
              )}

              {profile?.bio && (
                <p className="text-sm sm:text-base opacity-75 leading-relaxed max-w-xl mx-auto lg:mx-0">
                  {profile.bio}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
                {showContact && (
                  <a
                    href="#aurora-contact"
                    className="inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold shadow-lg transition-transform hover:-translate-y-0.5"
                    style={{
                      ...gradientBgStyle,
                      boxShadow: `0 10px 28px -8px ${colors.primary}66`,
                    }}
                  >
                    Get In Touch
                    <ArrowRight className="h-4 w-4" />
                  </a>
                )}

                {profile?.website && (
                  <a
                    href={profile.website}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium border transition-colors hover:opacity-90"
                    style={glassStyle}
                  >
                    <Globe className="h-4 w-4" style={{ color: colors.accent }} />
                    Website
                  </a>
                )}
              </div>

              {activeSocials.length > 0 && (
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-2">
                  {activeSocials.map((s) => {
                    const Icon = s.icon;
                    return (
                      <a
                        key={s.key}
                        href={profile.socialLinks[s.key]}
                        target="_blank"
                        rel="noreferrer"
                        title={s.label}
                        aria-label={s.label}
                        className="h-11 w-11 rounded-full border flex items-center justify-center transition-all hover:-translate-y-1"
                        style={glassStyle}
                      >
                        <Icon className="h-4 w-4" />
                      </a>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="flex justify-center">
              <div className="relative h-60 w-60 sm:h-72 sm:w-72 flex items-center justify-center">
                <div
                  className="absolute -inset-4 rounded-full blur-2xl opacity-45 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle, ${colors.primary}55 0%, ${colors.accent}33 55%, transparent 75%)`,
                  }}
                />
                <div
                  className="relative h-52 w-52 sm:h-64 sm:w-64 rounded-full p-[3px]"
                  style={{
                    background: `linear-gradient(135deg, ${colors.accent}, ${colors.primary}, #a5b4fc)`,
                  }}
                >
                  {profile?.profilePhotoUrl ? (
                    <img
                      src={profile.profilePhotoUrl}
                      alt={profile.fullName}
                      className="h-full w-full rounded-full object-cover"
                      style={{ backgroundColor: colors.background }}
                    />
                  ) : (
                    <div
                      className="h-full w-full rounded-full flex items-center justify-center text-4xl font-extrabold"
                      style={{ backgroundColor: colors.surface, ...gradientTextStyle }}
                    >
                      {getInitials(profile?.fullName)}
                    </div>
                  )}
                </div>

                {ORBIT_ICONS.map(({ Icon, pos }, idx) => (
                  <div
                    key={idx}
                    className={`hidden sm:flex absolute ${pos} h-9 w-9 rounded-xl border items-center justify-center shadow-lg`}
                    style={glassStyle}
                  >
                    <Icon className="h-4 w-4" style={{ color: colors.accent }} />
                  </div>
                ))}

                <div
                  className="absolute -top-1 right-0 sm:-right-4 rounded-xl border px-3 py-2 shadow-xl"
                  style={glassStyle}
                >
                  <p className="text-xs font-bold" style={{ color: colors.accent }}>
                    {experience.length || 1}+ Roles
                  </p>
                  <p className="text-[10px] opacity-70">Experience</p>
                </div>

                <div
                  className="absolute -bottom-1 left-0 sm:-left-4 rounded-xl border px-3 py-2 shadow-xl"
                  style={glassStyle}
                >
                  <p className="text-xs font-bold" style={{ color: colors.primary }}>
                    {projects.length}+ Built
                  </p>
                  <p className="text-[10px] opacity-70">Projects</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {[
              { value: `${experience.length || 1}+`, label: 'Roles & Experience' },
              { value: `${projects.length}+`, label: 'Completed Projects' },
              { value: `${skills.length}+`, label: 'Technologies' },
              { value: `${education.length || 1}`, label: 'Education Credentials' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border px-4 py-4 text-center transition-transform hover:-translate-y-0.5"
                style={glassStyle}
              >
                <p className="text-2xl sm:text-3xl font-extrabold" style={gradientTextStyle}>
                  {stat.value}
                </p>
                <p className="mt-1 text-xs opacity-70">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'skills' && showSkills) {
      return (
        <RevealOnScroll key="skills" disabled={disableReveal}>
          <section id="aurora-skills" className="py-12 space-y-8">
            <div className="text-center space-y-2">
              <h2
                className="text-3xl sm:text-4xl font-bold"
                style={{ fontFamily: `${typography.headingFont}, system-ui, sans-serif`, ...gradientTextStyle }}
              >
                Skills
              </h2>
              <p className="text-sm opacity-70">Technologies and tools I work with</p>
            </div>

            <div className="space-y-7">
              {Object.entries(skillGroups).map(([category, items], groupIdx) => {
                const badge = SKILL_CATEGORY_STYLES[groupIdx % SKILL_CATEGORY_STYLES.length];
                return (
                  <div key={category} className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="h-10 w-10 rounded-xl border flex items-center justify-center shrink-0"
                        style={{ backgroundColor: badge.bg, color: badge.color, borderColor: badge.border }}
                      >
                        <Code2 className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold">{category}</h3>
                        <p className="text-xs opacity-65">
                          {items.length} {items.length === 1 ? 'technology' : 'technologies'}
                        </p>
                      </div>
                      <div className="flex-1 h-px ml-2" style={{ backgroundColor: subtleBorder }} />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                      {items.map((skill) => (
                        <div
                          key={skill._id}
                          className="rounded-2xl border px-4 py-3.5 flex items-center justify-between gap-3 transition-transform hover:-translate-y-0.5"
                          style={glassStyle}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className="h-9 w-9 rounded-xl flex items-center justify-center text-xs font-bold shrink-0"
                              style={{ backgroundColor: badge.bg, color: badge.color }}
                            >
                              {skill.name.slice(0, 2).toUpperCase()}
                            </span>
                            <div className="min-w-0">
                              <p className="text-sm font-semibold truncate">{skill.name}</p>
                              {skill.proficiencyLevel && (
                                <p className="text-[11px] opacity-65 truncate">{skill.proficiencyLevel}</p>
                              )}
                            </div>
                          </div>
                          {skill.yearsOfExperience > 0 && (
                            <span className="text-[11px] opacity-60 shrink-0">{skill.yearsOfExperience}y</span>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </RevealOnScroll>
      );
    }

    if (key === 'experience' && showExp) {
      return (
        <RevealOnScroll key="experience" disabled={disableReveal}>
          <section id="aurora-experience" className="py-12 space-y-8">
            <div className="text-center space-y-2">
              <h2
                className="text-3xl sm:text-4xl font-bold"
                style={{ fontFamily: `${typography.headingFont}, system-ui, sans-serif`, ...gradientTextStyle }}
              >
                Experience
              </h2>
              <p className="text-sm opacity-70">Roles, impact, and engineering journey</p>
            </div>

            <div className="relative space-y-6">
              <div
                className="hidden md:block absolute left-1/2 top-2 bottom-2 w-0.5 -translate-x-1/2"
                style={{
                  background: `linear-gradient(to bottom, ${colors.primary}, ${colors.accent}, #a855f7)`,
                }}
              />

              {experience.map((exp, idx) => {
                const isLeft = idx % 2 === 0;
                return (
                  <div
                    key={exp._id}
                    className={`relative md:w-[calc(50%-1.5rem)] ${isLeft ? 'md:mr-auto' : 'md:ml-auto'}`}
                  >
                    <span
                      className={`hidden md:block absolute top-6 h-3.5 w-3.5 rounded-full border-2 ${
                        isLeft ? '-right-[calc(1.5rem+7px)]' : '-left-[calc(1.5rem+7px)]'
                      }`}
                      style={{
                        backgroundColor: colors.accent,
                        borderColor: colors.background,
                        boxShadow: `0 0 12px ${colors.accent}`,
                      }}
                    />

                    <div className="rounded-2xl border p-6 space-y-3 transition-transform hover:-translate-y-1" style={glassStyle}>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium"
                          style={{ backgroundColor: `${colors.primary}26`, color: colors.accent }}
                        >
                          <Briefcase className="h-3 w-3" />
                          {exp.employmentType || 'Work'}
                        </span>
                        <span className="text-xs font-medium" style={{ color: colors.accent }}>
                          {formatDateRange(exp.startDate, exp.endDate, exp.isCurrent)}
                        </span>
                      </div>

                      <div>
                        <h3 className="text-lg font-bold">{exp.position}</h3>
                        <p className="text-sm opacity-75">
                          {exp.company}
                          {exp.location ? ` · ${exp.location}` : ''}
                        </p>
                      </div>

                      {exp.description && (
                        <p className="text-sm opacity-75 leading-relaxed">{exp.description}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </RevealOnScroll>
      );
    }

    if (key === 'education' && showEdu) {
      return (
        <RevealOnScroll key="education" disabled={disableReveal}>
          <section id="aurora-education" className="py-12 space-y-8">
            <div className="text-center space-y-2">
              <h2
                className="text-3xl sm:text-4xl font-bold"
                style={{ fontFamily: `${typography.headingFont}, system-ui, sans-serif`, ...gradientTextStyle }}
              >
                Education
              </h2>
              <p className="text-sm opacity-70">Academic background and credentials</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {education.map((edu) => (
                <div
                  key={edu._id}
                  className="rounded-2xl border overflow-hidden flex flex-col transition-transform hover:-translate-y-1"
                  style={glassStyle}
                >
                  <div
                    className="h-1 w-full"
                    style={{
                      background: `linear-gradient(to right, ${colors.primary}, ${colors.accent}, #6366f1)`,
                    }}
                  />
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2.5">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium"
                        style={{
                          backgroundColor: `${colors.primary}1a`,
                          borderColor: `${colors.primary}38`,
                          color: colors.accent,
                        }}
                      >
                        <GraduationCap className="h-3.5 w-3.5" />
                        {edu.institution}
                      </span>
                      <h3 className="text-base font-bold">{edu.degree}</h3>
                      {edu.fieldOfStudy && <p className="text-sm opacity-80">{edu.fieldOfStudy}</p>}
                      {edu.description && (
                        <p className="text-xs opacity-70 leading-relaxed line-clamp-3">{edu.description}</p>
                      )}
                    </div>

                    <div
                      className="pt-3 border-t flex items-center justify-between text-xs opacity-70"
                      style={{ borderColor: subtleBorder }}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Award className="h-3.5 w-3.5" style={{ color: colors.accent }} />
                        Credential
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {formatDateRange(edu.startDate, edu.endDate, edu.isCurrent)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </RevealOnScroll>
      );
    }

    if (key === 'certificates' && showCerts) {
      return (
        <RevealOnScroll key="certificates" disabled={disableReveal}>
          <section id="aurora-certificates" className="py-12 space-y-8">
            <div className="text-center space-y-2">
              <h2
                className="text-3xl sm:text-4xl font-bold"
                style={{ fontFamily: `${typography.headingFont}, system-ui, sans-serif`, ...gradientTextStyle }}
              >
                Certificates
              </h2>
              <p className="text-sm opacity-70">Credentials and certificates earned</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {certificates.map((cert) => (
                <article
                  key={cert._id}
                  className="rounded-2xl border overflow-hidden flex flex-col justify-between transition-transform hover:-translate-y-1"
                  style={glassStyle}
                >
                  <div>
                    <div
                      className="h-1 w-full"
                      style={{
                        background: `linear-gradient(to right, ${colors.primary}, ${colors.accent}, #6366f1)`,
                      }}
                    />
                    {cert.imageUrl && (
                      <div className="aspect-[4/3] bg-white p-2 border-b border-white/10">
                        <img
                          src={cert.imageUrl}
                          alt={cert.title}
                          className="h-full w-full object-contain rounded"
                        />
                      </div>
                    )}
                    <div className="p-5 space-y-2.5">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium"
                        style={{
                          backgroundColor: `${colors.primary}1a`,
                          borderColor: `${colors.primary}38`,
                          color: colors.accent,
                        }}
                      >
                        <Award className="h-3.5 w-3.5" />
                        {cert.issuer}
                      </span>
                      <h3 className="text-base font-bold line-clamp-2">{cert.title}</h3>
                      {cert.description && (
                        <p className="text-xs opacity-70 leading-relaxed line-clamp-3">{cert.description}</p>
                      )}
                    </div>
                  </div>

                  <div
                    className="px-5 py-3 border-t flex items-center justify-between text-xs opacity-75"
                    style={{ borderColor: subtleBorder }}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" style={{ color: colors.accent }} />
                      {cert.issueDate ? new Date(cert.issueDate).toLocaleDateString() : ''}
                    </span>
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 font-semibold hover:opacity-80"
                        style={{ color: colors.accent }}
                      >
                        Verify <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        </RevealOnScroll>
      );
    }

    if (key === 'projects' && showProjects) {
      return (
        <RevealOnScroll key="projects" disabled={disableReveal}>
          <section id="aurora-projects" className="py-12 space-y-8">
            <div className="text-center space-y-2">
              <span
                className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium"
                style={{
                  backgroundColor: `${colors.accent}18`,
                  borderColor: `${colors.accent}38`,
                  color: colors.accent,
                }}
              >
                Selected work
              </span>
              <h2
                className="text-3xl sm:text-4xl font-bold"
                style={{ fontFamily: `${typography.headingFont}, system-ui, sans-serif`, ...gradientTextStyle }}
              >
                Projects
              </h2>
              <p className="text-sm opacity-70">Featured work and case studies</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {projects.map((proj, idx) => {
                const accent = PROJECT_ACCENTS[idx % PROJECT_ACCENTS.length];
                const techs = proj.technologies || [];
                return (
                  <article
                    key={proj._id}
                    className="rounded-2xl border overflow-hidden flex flex-col justify-between transition-all hover:-translate-y-1.5"
                    style={{
                      backgroundColor: colors.surface,
                      borderColor: `${accent}40`,
                      boxShadow: `0 12px 30px -16px ${accent}55`,
                    }}
                  >
                    <div>
                      <div className="relative aspect-[16/9] overflow-hidden bg-slate-950">
                        {proj.thumbnailUrl ? (
                          <img
                            src={proj.thumbnailUrl}
                            alt={proj.title}
                            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                          />
                        ) : (
                          <div
                            className="h-full w-full flex items-center justify-center text-sm font-semibold opacity-60"
                            style={{
                              background: `linear-gradient(135deg, ${colors.primary}25, ${colors.accent}18)`,
                            }}
                          >
                            {proj.title}
                          </div>
                        )}
                        <div className="absolute top-3 left-3">
                          <span className="rounded-full bg-black/65 border border-white/20 backdrop-blur-sm px-2.5 py-0.5 text-[11px] font-medium text-white">
                            {proj.isFeatured ? 'Featured' : 'Project'}
                          </span>
                        </div>
                        <div className="absolute top-3 right-3">
                          <span className="rounded-full bg-black/65 border border-white/20 backdrop-blur-sm px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
                            Completed
                          </span>
                        </div>
                      </div>

                      <div className="p-5 space-y-3">
                        <div className="flex items-center gap-2">
                          <span className="h-2.5 w-2.5 rounded-full shrink-0" style={{ backgroundColor: accent }} />
                          <h3 className="text-base font-bold truncate">{proj.title}</h3>
                        </div>

                        {proj.description && (
                          <p className="text-xs sm:text-sm opacity-75 leading-relaxed line-clamp-3">
                            {proj.description}
                          </p>
                        )}

                        {techs.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 pt-1">
                            {techs.slice(0, 4).map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md border px-2 py-0.5 text-[11px] font-medium"
                                style={{
                                  borderColor: `${accent}35`,
                                  backgroundColor: `${accent}14`,
                                  color: accent,
                                }}
                              >
                                {tech}
                              </span>
                            ))}
                            {techs.length > 4 && (
                              <span
                                className="rounded-md border px-2 py-0.5 text-[11px] font-medium opacity-75"
                                style={{ borderColor: subtleBorder }}
                              >
                                +{techs.length - 4}
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>

                    <div
                      className="px-5 py-3.5 border-t flex items-center justify-between gap-2"
                      style={{ borderColor: subtleBorder }}
                    >
                      <div className="flex items-center gap-2">
                        {proj.githubUrl && (
                          <a
                            href={proj.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={() => onProjectClick?.(proj)}
                            title="GitHub Repository"
                            className="h-9 w-9 rounded-lg border flex items-center justify-center transition-colors hover:opacity-80"
                            style={{ borderColor: subtleBorder }}
                          >
                            <GitHubIcon className="h-4 w-4" />
                          </a>
                        )}
                        {proj.liveDemoUrl && (
                          <a
                            href={proj.liveDemoUrl}
                            target="_blank"
                            rel="noreferrer"
                            onClick={() => onProjectClick?.(proj)}
                            title="Live Demo"
                            className="h-9 w-9 rounded-lg border flex items-center justify-center transition-colors hover:opacity-80"
                            style={{ borderColor: subtleBorder }}
                          >
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        )}
                      </div>

                      {(proj.liveDemoUrl || proj.githubUrl) && (
                        <a
                          href={proj.liveDemoUrl || proj.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={() => onProjectClick?.(proj)}
                          className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-opacity hover:opacity-90"
                          style={{ backgroundColor: accent, color: getContrastText(accent) }}
                        >
                          Details
                          <ArrowRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </RevealOnScroll>
      );
    }

    if (key === 'contact' && showContact && contactSection) {
      return (
        <RevealOnScroll key="contact" disabled={disableReveal}>
          <section id="aurora-contact" className="py-12 space-y-8">
            <div className="text-center space-y-2">
              <h2
                className="text-3xl sm:text-4xl font-bold"
                style={{ fontFamily: `${typography.headingFont}, system-ui, sans-serif`, ...gradientTextStyle }}
              >
                Contact
              </h2>
              <p className="text-sm opacity-70">Let&apos;s work together</p>
            </div>

            <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-6 items-start">
              <div className="rounded-2xl border p-6 space-y-5" style={glassStyle}>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: colors.accent }}>
                    Let&apos;s connect
                  </p>
                  <h3 className="mt-1 text-xl font-bold">Contact Information</h3>
                </div>

                <div className="space-y-3">
                  {profile?.emailVisible && profile?.publicEmail && (
                    <div
                      className="rounded-2xl border p-3.5 flex items-center gap-3"
                      style={{ borderColor: subtleBorder }}
                    >
                      <span
                        className="h-10 w-10 rounded-xl flex items-center justify-center shrink-0"
                        style={{ backgroundColor: `${colors.accent}1f`, color: colors.accent }}
                      >
                        <Mail className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs opacity-60">Email</p>
                        <p className="text-sm font-medium truncate">{profile.publicEmail}</p>
                      </div>
                    </div>
                  )}

                  {profile?.phoneVisible && profile?.phone && (
                    <div
                      className="rounded-2xl border p-3.5 flex items-center gap-3"
                      style={{ borderColor: subtleBorder }}
                    >
                      <span
                        className="h-10 w-10 rounded-xl flex items-center justify-center shrink-0"
                        style={{ backgroundColor: `${colors.primary}24`, color: colors.primary }}
                      >
                        <Phone className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs opacity-60">Phone</p>
                        <p className="text-sm font-medium truncate">{profile.phone}</p>
                      </div>
                    </div>
                  )}

                  {profile?.location && (
                    <div
                      className="rounded-2xl border p-3.5 flex items-center gap-3"
                      style={{ borderColor: subtleBorder }}
                    >
                      <span
                        className="h-10 w-10 rounded-xl flex items-center justify-center shrink-0"
                        style={{ backgroundColor: 'rgba(244, 63, 94, 0.16)', color: '#fb7185' }}
                      >
                        <MapPin className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs opacity-60">Location</p>
                        <p className="text-sm font-medium truncate">{profile.location}</p>
                      </div>
                    </div>
                  )}
                </div>

                {activeSocials.length > 0 && (
                  <div className="pt-2 space-y-2.5">
                    <p className="text-xs font-medium opacity-70">Social Media</p>
                    <div className="flex flex-wrap gap-2">
                      {activeSocials.map((s) => {
                        const Icon = s.icon;
                        return (
                          <a
                            key={s.key}
                            href={profile.socialLinks[s.key]}
                            target="_blank"
                            rel="noreferrer"
                            title={s.label}
                            className="h-10 w-10 rounded-xl border flex items-center justify-center transition-transform hover:-translate-y-0.5"
                            style={{ borderColor: subtleBorder }}
                          >
                            <Icon className="h-4 w-4" />
                          </a>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              <div className="rounded-2xl border p-6 sm:p-8" style={glassStyle}>
                <p className="text-xs font-semibold uppercase tracking-wider mb-1" style={{ color: colors.accent }}>
                  Have a project in mind?
                </p>
                <div className="-mt-4">{contactSection}</div>
              </div>
            </div>
          </section>
        </RevealOnScroll>
      );
    }

    return null;
  };

  return (
    <div
      className="min-h-screen relative overflow-hidden"
      style={{
        backgroundColor: colors.background,
        color: colors.text,
        fontFamily: `${typography.bodyFont}, system-ui, sans-serif`,
      }}
    >
      {/* Ambient aurora glow blobs */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full blur-[110px] opacity-25"
        style={{ backgroundColor: colors.primary }}
      />
      <div
        className="pointer-events-none absolute top-40 -right-24 h-80 w-80 rounded-full blur-[110px] opacity-20"
        style={{ backgroundColor: colors.accent }}
      />

      {/* Top Glass Navbar */}
      <header className="sticky top-0 z-20 border-b backdrop-blur-xl" style={glassStyle}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <a href="#aurora-about" className="flex items-center gap-2.5 min-w-0">
            <div className="relative shrink-0">
              <div
                className="h-9 w-9 rounded-full p-[2px]"
                style={{ background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent}, #6366f1)` }}
              >
                {profile?.profilePhotoUrl ? (
                  <img
                    src={profile.profilePhotoUrl}
                    alt={profile.fullName}
                    className="h-full w-full rounded-full object-cover"
                  />
                ) : (
                  <div
                    className="h-full w-full rounded-full flex items-center justify-center text-xs font-bold"
                    style={{ backgroundColor: colors.background }}
                  >
                    {getInitials(profile?.fullName)}
                  </div>
                )}
              </div>
              <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-slate-950" />
            </div>
            <span className="font-bold text-sm sm:text-base truncate" style={gradientTextStyle}>
              {profile?.fullName || 'Portfolio'}
            </span>
          </a>

          {navItems.length > 0 && (
            <nav
              aria-label="Portfolio sections"
              className="hidden md:flex items-center gap-1 rounded-full border px-2 py-1"
              style={{ borderColor: subtleBorder }}
            >
              {navItems.map((item, idx) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="px-3 py-1 rounded-full text-xs font-medium transition-opacity hover:opacity-100"
                  style={idx === 0 ? gradientBgStyle : { opacity: 0.78 }}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          )}

          {showContact && (
            <a
              href="#aurora-contact"
              className="rounded-full px-3.5 py-1.5 text-xs font-semibold shrink-0 transition-opacity hover:opacity-90"
              style={gradientBgStyle}
            >
              Hire Me
            </a>
          )}
        </div>
      </header>

      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        {sectionOrder.map((key) => renderSection(key))}
      </main>

      <footer className="relative z-10 border-t py-8 text-xs" style={{ borderColor: subtleBorder }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 opacity-75">
          <p>
            © {new Date().getFullYear()} {profile?.fullName || 'Portfolio Owner'}. Built with PortfolioHub.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            {navItems.slice(0, 4).map((item) => (
              <a key={item.id} href={`#${item.id}`} className="hover:opacity-100" style={{ color: colors.accent }}>
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
