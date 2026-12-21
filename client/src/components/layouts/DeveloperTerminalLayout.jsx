import { RevealOnScroll } from './layoutUtils.jsx';

export function DeveloperTerminalLayout({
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
  const renderSection = (key) => {
    if (key === 'about' && showAbout) {
      return (
        <section key="about" className="space-y-4 animate-fade-in-up">
          <p className="text-xs" style={{ color: colors.primary }}>
            $ whoami --verbose
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            {profile?.profilePhotoUrl && (
              <img
                src={profile.profilePhotoUrl}
                alt={profile.fullName}
                className="h-20 w-20 rounded-xl object-cover border-2 shrink-0"
                style={{ borderColor: colors.primary }}
              />
            )}
            <div className="min-w-0">
              <h1
                className="text-2xl sm:text-4xl font-bold"
                style={{ color: colors.text, fontFamily: `${typography.headingFont}, monospace` }}
              >
                {profile?.fullName || 'Developer'}
              </h1>
              {profile?.professionalTitle && (
                <p className="mt-1 text-sm sm:text-base" style={{ color: colors.accent }}>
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
            {profile?.emailVisible && profile?.publicEmail && (
              <p className="break-all">
                <span style={{ color: colors.primary }}>email:</span> &quot;{profile.publicEmail}&quot;
              </p>
            )}
            {profile?.phoneVisible && profile?.phone && (
              <p>
                <span style={{ color: colors.primary }}>phone:</span> &quot;{profile.phone}&quot;
              </p>
            )}
            {profile?.bio && (
              <p className="opacity-85 leading-relaxed whitespace-pre-line">
                <span style={{ color: colors.primary }}>bio:</span> {profile.bio}
              </p>
            )}
            {(activeSocials.length > 0 || profile?.website) && (
              <div className="flex flex-wrap gap-3 pt-2">
                {profile?.website && (
                  <a href={profile.website} target="_blank" rel="noreferrer" className="underline" style={{ color: colors.accent }}>
                    [Website]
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
                      className="inline-flex items-center gap-1.5 underline"
                      style={{ color: colors.accent }}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      [{s.label}]
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      );
    }

    if (key === 'skills' && showSkills) {
      return (
        <RevealOnScroll key="skills" disabled={disableReveal}>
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
      );
    }

    if (key === 'projects' && showProjects) {
      return (
        <RevealOnScroll key="projects" disabled={disableReveal}>
          <section className="space-y-4">
            <p className="text-xs" style={{ color: colors.primary }}>
              $ ls -la ./projects
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {projects.map((proj) => (
                <article
                  key={proj._id}
                  className="rounded-xl border p-4 space-y-3"
                  style={{ backgroundColor: colors.background, borderColor: `${colors.primary}33` }}
                >
                  {proj.thumbnailUrl && (
                    <img
                      src={proj.thumbnailUrl}
                      alt={proj.title}
                      className="w-full aspect-video object-cover rounded-lg border"
                      style={{ borderColor: `${colors.text}18` }}
                    />
                  )}
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-bold text-base truncate" style={{ color: colors.accent }}>
                      ./{proj.slug || proj.title}
                    </h3>
                    {proj.isFeatured && (
                      <span className="text-[11px] px-2 py-0.5 rounded shrink-0" style={{ backgroundColor: colors.primary, color: '#020617' }}>
                        PINNED
                      </span>
                    )}
                  </div>
                  <p className="text-xs opacity-80 leading-relaxed">{proj.description}</p>
                  {proj.technologies?.length > 0 && (
                    <p className="text-xs break-words" style={{ color: colors.primary }}>
                      stack: [{proj.technologies.join(', ')}]
                    </p>
                  )}
                  <div className="flex flex-wrap gap-4 text-xs pt-1">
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
      );
    }

    if (key === 'education' && showEdu) {
      return (
        <RevealOnScroll key="education" disabled={disableReveal}>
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
      );
    }

    if (key === 'contact' && showContact) {
      return (
        <RevealOnScroll key="contact" disabled={disableReveal}>
          <section className="pt-4 border-t" style={{ borderColor: `${colors.primary}33` }}>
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
        fontFamily: `${typography.bodyFont}, JetBrains Mono, ui-monospace, monospace`,
      }}
      className="min-h-full p-3 sm:p-8"
    >
      <div
        className="max-w-5xl mx-auto rounded-2xl border overflow-hidden shadow-2xl"
        style={{ backgroundColor: colors.surface, borderColor: `${colors.primary}44` }}
      >
        <div
          className="px-4 py-3 border-b flex items-center justify-between text-xs gap-2"
          style={{ borderColor: `${colors.primary}33`, backgroundColor: `${colors.background}aa` }}
        >
          <div className="flex items-center gap-2 min-w-0">
            <span className="h-3 w-3 rounded-full bg-rose-500/80 shrink-0" />
            <span className="h-3 w-3 rounded-full bg-amber-400/80 shrink-0" />
            <span className="h-3 w-3 rounded-full bg-emerald-400/80 shrink-0" />
            <span className="ml-2 opacity-75 truncate">
              {profile?.username || 'dev'}@portfoliohub:~
            </span>
          </div>
          <span className="shrink-0" style={{ color: colors.accent }}>zsh · UTF-8</span>
        </div>

        <div className="p-4 sm:p-8 space-y-10 text-sm">
          {sectionOrder.map((k) => renderSection(k))}
        </div>
      </div>
    </div>
  );
}
