export function BlueprintLayout({
  profile,
  education,
  experience,
  skills,
  projects,
  contactSection,
  onProjectClick,
  colors,
  sectionOrder = ['about', 'experience', 'education', 'skills', 'projects', 'contact'],
  showAbout,
  showExp,
  showEdu,
  showSkills,
  showProjects,
  showContact,
}) {
  const gridBg = {
    backgroundColor: colors.background,
    color: colors.text,
    backgroundImage:
      'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
    backgroundSize: '32px 32px',
    fontFamily: 'JetBrains Mono, ui-monospace, monospace',
  };

  let figIndex = 0;

  return (
    <div style={gridBg} className="min-h-full py-10 px-4 sm:px-8">
      <div className="max-w-5xl mx-auto space-y-8">
        {showAbout && (
          <header className="border-2 border-dashed border-white/70 p-6 sm:p-8 bg-black/15">
            <p className="text-xs uppercase tracking-widest opacity-75 mb-2">SPEC // @{profile?.username}</p>
            <h1 className="text-3xl sm:text-5xl font-bold uppercase tracking-wider">
              {profile?.fullName || 'ARCHITECT'}
            </h1>
            {profile?.professionalTitle && <p className="text-sm mt-2 opacity-90">{profile.professionalTitle}</p>}
            {profile?.bio && <p className="text-xs sm:text-sm opacity-80 mt-4 leading-relaxed max-w-3xl">{profile.bio}</p>}
          </header>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sectionOrder.map((key) => {
            if (key === 'skills' && showSkills) {
              figIndex += 1;
              return (
                <section key="skills" className="border-2 border-white/75 p-5 bg-black/15 space-y-3">
                  <h2 className="text-xs font-bold uppercase tracking-widest">FIG.{figIndex} SKILLS</h2>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((s) => (
                      <span key={s._id} className="text-xs px-2.5 py-1 border border-white/50">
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
                <section key="projects" className="md:col-span-2 border-2 border-white/75 p-5 bg-black/15 space-y-4">
                  <h2 className="text-xs font-bold uppercase tracking-widest">FIG.{figIndex} WORK & SYSTEMS</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {projects.map((proj) => (
                      <div key={proj._id} className="border border-white/40 p-4 space-y-2">
                        <h3 className="font-bold text-sm uppercase">{proj.title}</h3>
                        <p className="text-xs opacity-80">{proj.description}</p>
                        {proj.liveDemoUrl && (
                          <a href={proj.liveDemoUrl} target="_blank" rel="noreferrer" onClick={() => onProjectClick?.(proj._id)} className="inline-block text-xs underline">
                            OPEN SPEC ↗
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              );
            }

            if (key === 'experience' && showExp) {
              figIndex += 1;
              return (
                <section key="experience" className="border-2 border-white/75 p-5 bg-black/15 space-y-3">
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
                <section key="education" className="border-2 border-white/75 p-5 bg-black/15 space-y-3">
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
                <section key="contact" className="md:col-span-2 border-2 border-white/75 p-6 bg-black/20">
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
