import {
  Briefcase,
  Code2,
  ExternalLink,
  Github,
  Globe,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';

export function GlassLayout({
  profile,
  education,
  experience,
  skills,
  projects,
  contactSection,
  onProjectClick,
  colors,
  typography,
  sectionOrder = ['about', 'experience', 'education', 'skills', 'projects', 'contact'],
  activeSocials,
  showAbout,
  showExp,
  showEdu,
  showSkills,
  showProjects,
  showContact,
}) {
  const glassCardStyle = {
    backgroundColor: `${colors.surface}88`,
    borderColor: 'rgba(255, 255, 255, 0.16)',
    boxShadow: `0 12px 40px -12px ${colors.primary}33`,
  };

  const renderSection = (key) => {
    if (key === 'about' && showAbout) {
      return (
        <header
          id="glass-about"
          key="about"
          className="rounded-3xl border backdrop-blur-xl p-6 sm:p-10 relative overflow-hidden animate-fade-in-up"
          style={glassCardStyle}
        >
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              {profile?.profilePhotoUrl && (
                <img
                  src={profile.profilePhotoUrl}
                  alt={profile.fullName}
                  className="h-24 w-24 rounded-2xl object-cover border border-white/25 shadow-lg"
                />
              )}
              <div className="space-y-2">
                <span
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full border border-white/20"
                  style={{ backgroundColor: `${colors.primary}28`, color: colors.accent }}
                >
                  <Sparkles className="h-3.5 w-3.5" />@{profile?.username || 'portfolio'}
                </span>
                <h1
                  className="text-3xl sm:text-5xl font-extrabold tracking-tight"
                  style={{ fontFamily: `${typography.headingFont}, system-ui, sans-serif` }}
                >
                  {profile?.fullName || 'Portfolio Owner'}
                </h1>
                {profile?.professionalTitle && (
                  <p className="text-base sm:text-lg font-medium" style={{ color: colors.accent }}>
                    {profile.professionalTitle}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 w-full md:w-auto shrink-0">
              <div className="rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-center">
                <p className="text-xl font-bold">{projects.length}</p>
                <p className="text-[11px] opacity-70">Projects</p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-center">
                <p className="text-xl font-bold">{experience.length}</p>
                <p className="text-[11px] opacity-70">Roles</p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-center">
                <p className="text-xl font-bold">{skills.length}</p>
                <p className="text-[11px] opacity-70">Skills</p>
              </div>
            </div>
          </div>

          {profile?.bio && (
            <p className="mt-6 text-sm sm:text-base opacity-85 leading-relaxed max-w-3xl whitespace-pre-line">
              {profile.bio}
            </p>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs">
            {profile?.location && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 bg-white/5">
                <MapPin className="h-3.5 w-3.5" style={{ color: colors.accent }} />
                {profile.location}
              </span>
            )}
            {profile?.emailVisible && profile?.publicEmail && (
              <a
                href={`mailto:${profile.publicEmail}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 bg-white/5"
              >
                <Mail className="h-3.5 w-3.5" style={{ color: colors.accent }} />
                {profile.publicEmail}
              </a>
            )}
            {profile?.phoneVisible && profile?.phone && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 bg-white/5">
                <Phone className="h-3.5 w-3.5" style={{ color: colors.accent }} />
                {profile.phone}
              </span>
            )}
            {profile?.website && (
              <a
                href={profile.website}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 transition-colors"
              >
                <Globe className="h-3.5 w-3.5" style={{ color: colors.primary }} />
                Website
              </a>
            )}
            {activeSocials.map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.key}
                  href={profile.socialLinks[s.key]}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 transition-colors"
                >
                  <Icon className="h-3.5 w-3.5" style={{ color: colors.primary }} />
                  {s.label}
                </a>
              );
            })}
          </div>
        </header>
      );
    }

    if (key === 'projects' && showProjects) {
      return (
        <section id="glass-projects" key="projects" className="space-y-4">
          <h2
            className="text-xl font-bold flex items-center gap-2"
            style={{ fontFamily: `${typography.headingFont}, system-ui, sans-serif` }}
          >
            <Sparkles className="h-5 w-5" style={{ color: colors.accent }} />
            Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {projects.map((proj) => (
              <article
                key={proj._id}
                className="rounded-3xl border backdrop-blur-xl overflow-hidden flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1"
                style={glassCardStyle}
              >
                <div>
                  {proj.thumbnailUrl && (
                    <img src={proj.thumbnailUrl} alt={proj.title} className="w-full aspect-video object-cover" />
                  )}
                  <div className="p-6 space-y-2">
                    <h3 className="text-lg font-bold">{proj.title}</h3>
                    <p className="text-sm opacity-80 leading-relaxed">{proj.description}</p>
                    {proj.technologies?.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {proj.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="text-xs px-2.5 py-0.5 rounded-full border border-white/15 bg-white/5"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                {(proj.githubUrl || proj.liveDemoUrl) && (
                  <div className="px-6 pb-5 flex items-center gap-4 text-xs font-semibold">
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => onProjectClick?.(proj._id)}
                        className="inline-flex items-center gap-1 opacity-85 hover:opacity-100"
                      >
                        <Github className="h-3.5 w-3.5" /> Code
                      </a>
                    )}
                    {proj.liveDemoUrl && (
                      <a
                        href={proj.liveDemoUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => onProjectClick?.(proj._id)}
                        className="inline-flex items-center gap-1"
                        style={{ color: colors.accent }}
                      >
                        <ExternalLink className="h-3.5 w-3.5" /> Live Demo
                      </a>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'experience' && showExp) {
      return (
        <section id="glass-experience" key="experience" className="space-y-4">
          <h2
            className="text-xl font-bold flex items-center gap-2"
            style={{ fontFamily: `${typography.headingFont}, system-ui, sans-serif` }}
          >
            <Briefcase className="h-5 w-5" style={{ color: colors.primary }} />
            Experience
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {experience.map((exp) => (
              <div key={exp._id} className="rounded-3xl border backdrop-blur-xl p-5 space-y-1.5" style={glassCardStyle}>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-semibold text-base">{exp.position}</h3>
                  <span className="text-xs opacity-70">
                    {exp.startDate?.slice(0, 7)} — {exp.isCurrent ? 'Present' : exp.endDate?.slice(0, 7)}
                  </span>
                </div>
                <p className="text-sm font-medium" style={{ color: colors.accent }}>
                  {exp.company}
                </p>
                {exp.description && <p className="text-xs opacity-80 leading-relaxed pt-1">{exp.description}</p>}
              </div>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'education' && showEdu) {
      return (
        <section id="glass-education" key="education" className="space-y-4">
          <h2
            className="text-xl font-bold flex items-center gap-2"
            style={{ fontFamily: `${typography.headingFont}, system-ui, sans-serif` }}
          >
            <GraduationCap className="h-5 w-5" style={{ color: colors.primary }} />
            Education
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {education.map((edu) => (
              <div key={edu._id} className="rounded-3xl border backdrop-blur-xl p-5" style={glassCardStyle}>
                <h3 className="font-semibold text-base">{edu.degree}</h3>
                <p className="text-sm opacity-80">{edu.institution}</p>
              </div>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'skills' && showSkills) {
      return (
        <section id="glass-skills" key="skills" className="rounded-3xl border backdrop-blur-xl p-6 space-y-4" style={glassCardStyle}>
          <h2
            className="text-xl font-bold flex items-center gap-2"
            style={{ fontFamily: `${typography.headingFont}, system-ui, sans-serif` }}
          >
            <Code2 className="h-5 w-5" style={{ color: colors.accent }} />
            Skills
          </h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill._id}
                className="text-xs px-3 py-1.5 rounded-full border border-white/20 bg-white/5 font-medium"
              >
                {skill.name} · <span style={{ color: colors.accent }}>{skill.proficiencyLevel}</span>
              </span>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'contact' && showContact) {
      return (
        <section id="glass-contact" key="contact" className="rounded-3xl border backdrop-blur-xl p-6 sm:p-8" style={glassCardStyle}>
          {contactSection}
        </section>
      );
    }

    return null;
  };

  return (
    <div
      style={{
        backgroundColor: colors.background,
        color: colors.text,
        fontFamily: `${typography.bodyFont}, system-ui, sans-serif`,
      }}
      className="relative min-h-full overflow-hidden py-10 px-4 sm:px-8"
    >
      {/* Soft ambient gradient orbs */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full blur-3xl opacity-35 animate-float-slow"
        style={{ backgroundColor: colors.primary }}
      />
      <div
        className="pointer-events-none absolute top-1/3 -right-24 h-96 w-96 rounded-full blur-3xl opacity-30 animate-float-slow"
        style={{ backgroundColor: colors.accent, animationDelay: '3s' }}
      />

      <div className="relative max-w-5xl mx-auto space-y-8">
        {sectionOrder.map((sectionKey) => renderSection(sectionKey))}
      </div>
    </div>
  );
}
