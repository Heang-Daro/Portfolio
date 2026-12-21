import { Briefcase, FolderGit2, Globe, GraduationCap, Mail, MapPin, Phone, Terminal } from 'lucide-react';
import { getInitials, RevealOnScroll } from './layoutUtils.jsx';

export function ModernSidebarLayout({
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
  sectionOrder = ['about', 'experience', 'education', 'skills', 'projects', 'contact'],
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
  const headingStyle = { fontFamily: `${typography.headingFont}, system-ui, sans-serif` };
  const mainSections = sectionOrder.filter((k) => k !== 'about');

  const renderMain = (key) => {
    if (key === 'projects' && showProjects) {
      return (
        <RevealOnScroll key="projects" disabled={disableReveal}>
          <section className="space-y-4">
            <h2 className="text-xl font-bold flex items-center gap-2" style={headingStyle}>
              <FolderGit2 className="h-5 w-5" style={{ color: colors.primary }} />
              Projects
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {projects.map((proj) => (
                <article key={proj._id} className="rounded-2xl border overflow-hidden flex flex-col justify-between" style={surfaceStyle}>
                  <div>
                    {proj.thumbnailUrl && (
                      <img src={proj.thumbnailUrl} alt={proj.title} className="w-full aspect-video object-cover" />
                    )}
                    <div className="p-5 space-y-2">
                      <h3 className="font-bold text-base" style={headingStyle}>{proj.title}</h3>
                      <p className="text-sm opacity-80">{proj.description}</p>
                      {proj.technologies?.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {proj.technologies.map((tech) => (
                            <span key={tech} className="text-[11px] px-2 py-0.5 rounded bg-white/5 border border-white/10">
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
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
      );
    }

    if (key === 'experience' && showExp) {
      return (
        <RevealOnScroll key="experience" disabled={disableReveal}>
          <section className="space-y-4">
            <h2 className="text-xl font-bold flex items-center gap-2" style={headingStyle}>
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
      );
    }

    if (key === 'skills' && showSkills) {
      return (
        <RevealOnScroll key="skills" disabled={disableReveal}>
          <section className="space-y-4">
            <h2 className="text-xl font-bold flex items-center gap-2" style={headingStyle}>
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
      );
    }

    if (key === 'education' && showEdu) {
      return (
        <RevealOnScroll key="education" disabled={disableReveal}>
          <section className="space-y-3">
            <h2 className="text-xl font-bold flex items-center gap-2" style={headingStyle}>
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
      );
    }

    if (key === 'contact' && showContact) {
      return (
        <RevealOnScroll key="contact" disabled={disableReveal}>
          <section className="p-6 rounded-2xl border" style={surfaceStyle}>
            {contactSection}
          </section>
        </RevealOnScroll>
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
      className="min-h-full p-5 sm:p-10"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-8 items-start">
        {showAbout && (
          <aside className="lg:sticky lg:top-8 rounded-2xl border p-6 space-y-5" style={surfaceStyle}>
            <div className="flex items-center gap-4 lg:flex-col lg:items-start">
              {profile?.profilePhotoUrl ? (
                <img
                  src={profile.profilePhotoUrl}
                  alt={profile.fullName}
                  className="h-20 w-20 lg:h-24 lg:w-24 rounded-2xl object-cover border-2 shrink-0"
                  style={{ borderColor: colors.primary }}
                />
              ) : (
                <div
                  className="h-20 w-20 rounded-2xl flex items-center justify-center text-2xl font-bold shrink-0"
                  style={{ backgroundColor: `${colors.primary}25`, color: colors.primary }}
                >
                  {getInitials(profile?.fullName)}
                </div>
              )}
              <div className="min-w-0">
                <h1 className="text-2xl font-bold tracking-tight" style={headingStyle}>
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
                  <MapPin className="h-3.5 w-3.5 shrink-0" style={{ color: colors.accent }} />
                  {profile.location}
                </p>
              )}
              {profile?.emailVisible && profile?.publicEmail && (
                <p className="flex items-center gap-2 truncate">
                  <Mail className="h-3.5 w-3.5 shrink-0" style={{ color: colors.accent }} />
                  <span className="truncate">{profile.publicEmail}</span>
                </p>
              )}
              {profile?.phoneVisible && profile?.phone && (
                <p className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 shrink-0" style={{ color: colors.accent }} />
                  {profile.phone}
                </p>
              )}
              {profile?.website && (
                <a href={profile.website} target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:underline">
                  <Globe className="h-3.5 w-3.5 shrink-0" style={{ color: colors.accent }} />
                  Website
                </a>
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

        <main className="space-y-10 min-w-0">
          {mainSections.map((k) => renderMain(k))}
        </main>
      </div>
    </div>
  );
}
