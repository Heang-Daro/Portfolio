import { Folder, Terminal, User, Mail } from 'lucide-react';

export function DesktopOsLayout({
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
  const windowStyle = {
    backgroundColor: colors.surface,
    borderColor: `${colors.accent}55`,
    boxShadow: '0 20px 45px -15px rgba(0,0,0,0.65)',
  };

  return (
    <div
      style={{
        backgroundColor: colors.background,
        color: colors.text,
        fontFamily: `${typography.bodyFont}, system-ui, sans-serif`,
      }}
      className="min-h-full flex flex-col"
    >
      {/* OS Top Menu Bar */}
      <div className="h-9 px-4 border-b border-white/10 bg-black/40 flex items-center justify-between text-xs font-medium">
        <span className="font-bold">PortfolioHub OS</span>
        <span className="opacity-70">@{profile?.username || 'user'} · Desktop</span>
      </div>

      <div className="flex-1 p-4 sm:p-8 flex flex-col lg:flex-row gap-6 max-w-6xl w-full mx-auto">
        {/* Left App Dock */}
        <aside className="flex lg:flex-col gap-3 shrink-0 overflow-x-auto pb-1">
          {showAbout && (
            <a href="#os-about" className="h-12 w-12 rounded-2xl flex items-center justify-center shadow-lg shrink-0" style={{ backgroundColor: colors.primary, color: '#020617' }} title="About">
              <User className="h-5 w-5" />
            </a>
          )}
          {showProjects && (
            <a href="#os-projects" className="h-12 w-12 rounded-2xl flex items-center justify-center shadow-lg shrink-0" style={{ backgroundColor: colors.accent, color: '#020617' }} title="Projects">
              <Folder className="h-5 w-5" />
            </a>
          )}
          {showSkills && (
            <a href="#os-skills" className="h-12 w-12 rounded-2xl flex items-center justify-center shadow-lg shrink-0 bg-amber-400 text-slate-950" title="Skills">
              <Terminal className="h-5 w-5" />
            </a>
          )}
          {showContact && (
            <a href="#os-contact" className="h-12 w-12 rounded-2xl flex items-center justify-center shadow-lg shrink-0 bg-white/15 text-white" title="Contact">
              <Mail className="h-5 w-5" />
            </a>
          )}
        </aside>

        {/* Desktop Windows */}
        <div className="flex-1 space-y-6 min-w-0">
          {sectionOrder.map((key) => {
            if (key === 'about' && showAbout) {
              return (
                <section id="os-about" key="about" className="rounded-2xl border overflow-hidden" style={windowStyle}>
                  <div className="px-4 py-2 bg-black/25 border-b border-white/10 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                      <span className="ml-2 opacity-75">about.app</span>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5">
                    {profile?.profilePhotoUrl && (
                      <img src={profile.profilePhotoUrl} alt={profile.fullName} className="h-20 w-20 rounded-xl object-cover border border-white/20" />
                    )}
                    <div className="space-y-1.5">
                      <h1 className="text-2xl sm:text-4xl font-extrabold" style={{ fontFamily: `${typography.headingFont}, system-ui, sans-serif` }}>
                        {profile?.fullName || 'Portfolio Owner'}
                      </h1>
                      {profile?.professionalTitle && (
                        <p className="text-sm font-semibold" style={{ color: colors.accent }}>{profile.professionalTitle}</p>
                      )}
                      {profile?.bio && <p className="text-sm opacity-80 pt-1">{profile.bio}</p>}
                      <div className="flex flex-wrap gap-2 pt-2">
                        {activeSocials.map((s) => {
                          const Icon = s.icon;
                          return (
                            <a key={s.key} href={profile.socialLinks[s.key]} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded bg-white/10 hover:bg-white/20">
                              <Icon className="h-3.5 w-3.5 shrink-0" />
                              {s.label}
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </section>
              );
            }

            if (key === 'projects' && showProjects) {
              return (
                <section id="os-projects" key="projects" className="rounded-2xl border overflow-hidden" style={windowStyle}>
                  <div className="px-4 py-2 bg-black/25 border-b border-white/10 flex items-center gap-2 text-xs">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    <span className="font-semibold">projects.app</span>
                  </div>
                  <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {projects.map((proj) => (
                      <article key={proj._id} className="rounded-xl border border-white/10 bg-black/20 p-4 space-y-2.5 flex flex-col justify-between">
                        <div className="space-y-2">
                          {proj.thumbnailUrl && <img src={proj.thumbnailUrl} alt={proj.title} className="w-full aspect-video object-cover rounded-lg" />}
                          <h3 className="font-bold text-base">{proj.title}</h3>
                          <p className="text-xs opacity-80">{proj.description}</p>
                        </div>
                        {(proj.liveDemoUrl || proj.githubUrl) && (
                          <div className="flex gap-3 pt-1 text-xs font-semibold">
                            {proj.liveDemoUrl && (
                              <a href={proj.liveDemoUrl} target="_blank" rel="noreferrer" onClick={() => onProjectClick?.(proj._id)} style={{ color: colors.accent }}>
                                Open App ↗
                              </a>
                            )}
                            {proj.githubUrl && (
                              <a href={proj.githubUrl} target="_blank" rel="noreferrer" onClick={() => onProjectClick?.(proj._id)} className="opacity-75 hover:opacity-100">
                                Source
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

            if (key === 'skills' && showSkills) {
              return (
                <section id="os-skills" key="skills" className="rounded-2xl border overflow-hidden" style={windowStyle}>
                  <div className="px-4 py-2 bg-black/25 border-b border-white/10 text-xs font-semibold">skills.sys</div>
                  <div className="p-5 flex flex-wrap gap-2">
                    {skills.map((s) => (
                      <span key={s._id} className="text-xs px-3 py-1 rounded-lg border border-white/15 bg-black/20">
                        {s.name}
                      </span>
                    ))}
                  </div>
                </section>
              );
            }

            if (key === 'experience' && showExp) {
              return (
                <section key="experience" className="rounded-2xl border overflow-hidden" style={windowStyle}>
                  <div className="px-4 py-2 bg-black/25 border-b border-white/10 text-xs font-semibold">career.log</div>
                  <div className="p-5 space-y-3">
                    {experience.map((exp) => (
                      <div key={exp._id} className="text-sm">
                        <p className="font-bold">{exp.position} · {exp.company}</p>
                        <p className="text-xs opacity-70">{exp.startDate?.slice(0, 7)} — {exp.isCurrent ? 'Present' : exp.endDate?.slice(0, 7)}</p>
                      </div>
                    ))}
                  </div>
                </section>
              );
            }

            if (key === 'education' && showEdu) {
              return (
                <section key="education" className="rounded-2xl border overflow-hidden" style={windowStyle}>
                  <div className="px-4 py-2 bg-black/25 border-b border-white/10 text-xs font-semibold">education.txt</div>
                  <div className="p-5 space-y-2">
                    {education.map((edu) => (
                      <p key={edu._id} className="text-sm font-medium">{edu.degree} — <span className="opacity-75">{edu.institution}</span></p>
                    ))}
                  </div>
                </section>
              );
            }

            if (key === 'contact' && showContact) {
              return (
                <section id="os-contact" key="contact" className="rounded-2xl border p-6" style={windowStyle}>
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
