export function BlueprintLayout({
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
  const borderLine = `${colors.text}66`;
  const gridBg = {
    backgroundColor: colors.background,
    color: colors.text,
    backgroundImage: `linear-gradient(to right, ${colors.text}14 1px, transparent 1px), linear-gradient(to bottom, ${colors.text}14 1px, transparent 1px)`,
    backgroundSize: '32px 32px',
    fontFamily: `${typography?.bodyFont || 'JetBrains Mono'}, JetBrains Mono, ui-monospace, monospace`,
  };

  let figIndex = 0;

  return (
    <div style={gridBg} className="min-h-full py-10 px-4 sm:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        {showAbout && (
          <header className="border-2 border-dashed p-6 sm:p-8 bg-black/10" style={{ borderColor: borderLine }}>
            <p className="text-xs uppercase tracking-widest opacity-75 mb-2">SPEC // @{profile?.username}</p>
            <h1
              className="text-3xl sm:text-5xl font-bold uppercase tracking-wider"
              style={{ fontFamily: `${typography?.headingFont || 'JetBrains Mono'}, monospace` }}
            >
              {profile?.fullName || 'ARCHITECT'}
            </h1>
            {profile?.professionalTitle && <p className="text-sm mt-2 opacity-90">{profile.professionalTitle}</p>}
            {profile?.bio && <p className="text-xs sm:text-sm opacity-80 mt-4 leading-relaxed max-w-3xl">{profile.bio}</p>}
            {activeSocials.length > 0 && (
              <div className="flex flex-wrap gap-3 pt-4 text-xs">
                {activeSocials.map((s) => {
                  const Icon = s.icon;
                  return (
                    <a key={s.key} href={profile.socialLinks[s.key]} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 underline">
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      [{s.label}]
                    </a>
                  );
                })}
              </div>
            )}
          </header>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sectionOrder.map((key) => {
            if (key === 'skills' && showSkills) {
              figIndex += 1;
              return (
                <section key="skills" className="border-2 p-5 bg-black/10 space-y-3" style={{ borderColor: borderLine }}>
                  <h2 className="text-xs font-bold uppercase tracking-widest">FIG.{figIndex} SKILLS</h2>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((s) => (
                      <span key={s._id} className="text-xs px-2.5 py-1 border" style={{ borderColor: borderLine }}>
                        {s.name}
                      </span>
                    ))}
                  </div>
                </section>
              );
            }

            if (key === 'projects' && showProjects) {
              figIndex += 1;
              return (
                <section key="projects" className="md:col-span-2 border-2 p-5 bg-black/10 space-y-4" style={{ borderColor: borderLine }}>
                  <h2 className="text-xs font-bold uppercase tracking-widest">FIG.{figIndex} WORK & SYSTEMS</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {projects.map((proj) => (
                      <article key={proj._id} className="border p-4 space-y-2.5" style={{ borderColor: borderLine }}>
                        {proj.thumbnailUrl && (
                          <img src={proj.thumbnailUrl} alt={proj.title} className="w-full aspect-video object-cover border" style={{ borderColor: borderLine }} />
                        )}
                        <h3 className="font-bold text-sm uppercase">{proj.title}</h3>
                        <p className="text-xs opacity-80">{proj.description}</p>
                        {(proj.liveDemoUrl || proj.githubUrl) && (
                          <div className="flex gap-3 text-xs pt-1">
                            {proj.liveDemoUrl && (
                              <a href={proj.liveDemoUrl} target="_blank" rel="noreferrer" onClick={() => onProjectClick?.(proj._id)} className="underline">
                                OPEN SPEC ↗
                              </a>
                            )}
                            {proj.githubUrl && (
                              <a href={proj.githubUrl} target="_blank" rel="noreferrer" onClick={() => onProjectClick?.(proj._id)} className="underline opacity-80">
                                REPO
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
              figIndex += 1;
              return (
                <section key="experience" className="border-2 p-5 bg-black/10 space-y-3" style={{ borderColor: borderLine }}>
                  <h2 className="text-xs font-bold uppercase tracking-widest">FIG.{figIndex} EXPERIENCE</h2>
                  {experience.map((exp) => (
                    <div key={exp._id} className="text-xs space-y-0.5">
                      <p className="font-bold">{exp.position} @ {exp.company}</p>
                      <p className="opacity-70">{exp.startDate?.slice(0, 7)}</p>
                    </div>
                  ))}
                </section>
              );
            }

            if (key === 'education' && showEdu) {
              figIndex += 1;
              return (
                <section key="education" className="border-2 p-5 bg-black/10 space-y-3" style={{ borderColor: borderLine }}>
                  <h2 className="text-xs font-bold uppercase tracking-widest">FIG.{figIndex} EDUCATION</h2>
                  {education.map((edu) => (
                    <p key={edu._id} className="text-xs">{edu.degree} — {edu.institution}</p>
                  ))}
                </section>
              );
            }

            if (key === 'contact' && showContact) {
              figIndex += 1;
              return (
                <section key="contact" className="md:col-span-2 border-2 p-6 bg-black/15" style={{ borderColor: borderLine }}>
                  <p className="text-xs font-bold uppercase tracking-widest mb-4">FIG.{figIndex} CONTACT</p>
                  {contactSection}
                </section>
              );
            }

            return null;
          })}
        </div>
      </div>
    </div>
  );
}
