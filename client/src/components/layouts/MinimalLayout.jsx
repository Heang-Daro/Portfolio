import { RevealOnScroll } from './layoutUtils.jsx';

export function MinimalLayout({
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
  const headingStyle = { fontFamily: `${typography.headingFont}, system-ui, sans-serif` };

  const renderSection = (key) => {
    if (key === 'about' && showAbout) {
      return (
        <header key="about" className="space-y-4">
          <div className="flex items-center gap-4">
            {profile?.profilePhotoUrl && (
              <img
                src={profile.profilePhotoUrl}
                alt={profile.fullName}
                className="h-14 w-14 rounded-full object-cover grayscale hover:grayscale-0 transition-all shrink-0"
              />
            )}
            <div className="min-w-0">
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight" style={headingStyle}>
                {profile?.fullName || 'Portfolio Owner'}
              </h1>
              {profile?.professionalTitle && (
                <p className="text-sm opacity-75 mt-0.5">{profile.professionalTitle}</p>
              )}
            </div>
          </div>
          {profile?.bio && (
            <p className="text-base leading-relaxed opacity-85 whitespace-pre-line">{profile.bio}</p>
          )}
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium opacity-75 pt-1">
            {profile?.location && <span>{profile.location}</span>}
            {profile?.emailVisible && profile?.publicEmail && (
              <a href={`mailto:${profile.publicEmail}`} className="underline underline-offset-4">
                {profile.publicEmail}
              </a>
            )}
            {profile?.phoneVisible && profile?.phone && <span>{profile.phone}</span>}
            {profile?.website && (
              <a href={profile.website} target="_blank" rel="noreferrer" className="underline underline-offset-4">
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
                  className="inline-flex items-center gap-1.5 underline underline-offset-4"
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  {s.label}
                </a>
              );
            })}
          </div>
        </header>
      );
    }

    if (key === 'experience' && showExp) {
      return (
        <RevealOnScroll key="experience" disabled={disableReveal}>
          <section className="border-t pt-8 space-y-5" style={{ borderColor: `${colors.text}20` }}>
            <h2 className="text-xs uppercase tracking-[0.2em] font-semibold opacity-60" style={headingStyle}>
              Experience
            </h2>
            <div className="space-y-6">
              {experience.map((exp) => (
                <div key={exp._id} className="grid grid-cols-1 sm:grid-cols-[135px_1fr] gap-2">
                  <span className="text-xs opacity-60 tabular-nums pt-1">
                    {exp.startDate?.slice(0, 4)} — {exp.isCurrent ? 'Now' : exp.endDate?.slice(0, 4) || ''}
                  </span>
                  <div className="min-w-0">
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
      );
    }

    if (key === 'projects' && showProjects) {
      return (
        <RevealOnScroll key="projects" disabled={disableReveal}>
          <section className="border-t pt-8 space-y-5" style={{ borderColor: `${colors.text}20` }}>
            <h2 className="text-xs uppercase tracking-[0.2em] font-semibold opacity-60" style={headingStyle}>
              Selected Work
            </h2>
            <div className="divide-y" style={{ borderColor: `${colors.text}14` }}>
              {projects.map((proj) => (
                <div key={proj._id} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="font-semibold text-base">{proj.title}</h3>
                    <p className="text-sm opacity-75 mt-1">{proj.description}</p>
                    {proj.technologies?.length > 0 && (
                      <p className="text-xs opacity-60 mt-1.5">{proj.technologies.join(' · ')}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-xs shrink-0 pt-1">
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => onProjectClick?.(proj._id)}
                        className="underline underline-offset-4 opacity-80 hover:opacity-100"
                      >
                        Code
                      </a>
                    )}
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
      );
    }

    if (key === 'skills' && showSkills) {
      return (
        <RevealOnScroll key="skills" disabled={disableReveal}>
          <section className="border-t pt-8 space-y-3" style={{ borderColor: `${colors.text}20` }}>
            <h2 className="text-xs uppercase tracking-[0.2em] font-semibold opacity-60" style={headingStyle}>
              Skills
            </h2>
            <p className="text-sm leading-relaxed opacity-85">
              {skills.map((s) => s.name).join(' · ')}
            </p>
          </section>
        </RevealOnScroll>
      );
    }

    if (key === 'education' && showEdu) {
      return (
        <RevealOnScroll key="education" disabled={disableReveal}>
          <section className="border-t pt-8 space-y-4" style={{ borderColor: `${colors.text}20` }}>
            <h2 className="text-xs uppercase tracking-[0.2em] font-semibold opacity-60" style={headingStyle}>
              Education
            </h2>
            {education.map((edu) => (
              <div key={edu._id} className="flex flex-wrap justify-between gap-2 text-sm">
                <div>
                  <span className="font-medium">{edu.degree}</span> · <span className="opacity-75">{edu.institution}</span>
                </div>
                <span className="text-xs opacity-60 shrink-0">{edu.startDate?.slice(0, 4)}</span>
              </div>
            ))}
          </section>
        </RevealOnScroll>
      );
    }

    if (key === 'contact' && showContact) {
      return (
        <RevealOnScroll key="contact" disabled={disableReveal}>
          <section className="border-t pt-8" style={{ borderColor: `${colors.text}20` }}>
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
      className="min-h-full py-10 sm:py-14 px-5 sm:px-6"
    >
      <div className="max-w-2xl mx-auto space-y-12">
        {sectionOrder.map((k) => renderSection(k))}
      </div>
    </div>
  );
}
