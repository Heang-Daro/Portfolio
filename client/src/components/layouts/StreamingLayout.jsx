import { Play } from 'lucide-react';

export function StreamingLayout({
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
  const heroProject = projects.find((p) => p.isFeatured) || projects[0];
  const headingStyle = { fontFamily: `${typography.headingFont}, system-ui, sans-serif` };

  const renderSection = (key) => {
    if (key === 'about' && showAbout) {
      return (
        <section key="about" className="py-10 space-y-4 border-b" style={{ borderColor: `${colors.text}1a` }}>
          <p className="text-xs font-bold uppercase tracking-widest" style={{ color: colors.primary }}>
            {profile?.professionalTitle || 'Featured Creator'}
          </p>
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight" style={headingStyle}>
            {heroProject ? heroProject.title : profile?.fullName}
          </h1>
          <p className="text-sm sm:text-base opacity-80 max-w-2xl">
            {heroProject?.description || profile?.bio}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {heroProject?.liveDemoUrl && (
              <a
                href={heroProject.liveDemoUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => onProjectClick?.(heroProject._id)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-white text-black font-bold text-sm hover:opacity-90"
              >
                <Play className="h-4 w-4 fill-black" /> Play Demo
              </a>
            )}
            {showContact && (
              <a
                href="#stream-contact"
                className="px-5 py-2.5 rounded-md font-bold text-sm bg-white/15 hover:bg-white/25"
              >
                More Info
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
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-md border border-white/15 opacity-85 hover:opacity-100"
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  {s.label}
                </a>
              );
            })}
          </div>
        </section>
      );
    }

    if (key === 'projects' && showProjects) {
      return (
        <section key="projects" className="space-y-4">
          <h2 className="text-lg font-bold" style={headingStyle}>My Projects</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {projects.map((proj, idx) => (
              <article
                key={proj._id}
                className="rounded-xl overflow-hidden border border-white/10 flex flex-col justify-between"
                style={{ backgroundColor: colors.surface }}
              >
                <div>
                  {proj.thumbnailUrl ? (
                    <img src={proj.thumbnailUrl} alt={proj.title} className="w-full aspect-video object-cover" />
                  ) : (
                    <div
                      className="w-full aspect-video flex items-center justify-center font-black text-xl px-4 text-center"
                      style={{ backgroundColor: idx % 2 === 0 ? `${colors.primary}44` : `${colors.accent}44` }}
                    >
                      {proj.title}
                    </div>
                  )}
                  <div className="p-4 space-y-1.5">
                    <h3 className="font-bold text-base">{proj.title}</h3>
                    <p className="text-xs opacity-75 line-clamp-2">{proj.description}</p>
                    {proj.technologies?.length > 0 && (
                      <div className="flex flex-wrap gap-1 pt-1">
                        {proj.technologies.slice(0, 4).map((t) => (
                          <span key={t} className="text-[11px] px-2 py-0.5 rounded bg-white/10">
                            {t}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                {(proj.liveDemoUrl || proj.githubUrl) && (
                  <div className="px-4 pb-4 flex items-center gap-4 text-xs font-bold">
                    {proj.liveDemoUrl && (
                      <a
                        href={proj.liveDemoUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => onProjectClick?.(proj._id)}
                        style={{ color: colors.accent }}
                      >
                        Watch Demo ▶
                      </a>
                    )}
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => onProjectClick?.(proj._id)}
                        className="opacity-75 hover:opacity-100"
                      >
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
        <section key="skills" className="space-y-3">
          <h2 className="text-lg font-bold" style={headingStyle}>Tech Stack</h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((s) => (
              <span key={s._id} className="text-xs px-3 py-1.5 rounded bg-white/10 font-medium">
                {s.name}
              </span>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'experience' && showExp) {
      return (
        <section key="experience" className="space-y-3">
          <h2 className="text-lg font-bold" style={headingStyle}>Experience</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {experience.map((exp) => (
              <div key={exp._id} className="p-4 rounded-lg bg-white/5">
                <p className="font-bold text-sm">{exp.position} · {exp.company}</p>
                <p className="text-xs opacity-70">{exp.startDate?.slice(0, 7)}</p>
              </div>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'education' && showEdu) {
      return (
        <section key="education" className="space-y-3">
          <h2 className="text-lg font-bold" style={headingStyle}>Education</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {education.map((edu) => (
              <div key={edu._id} className="p-4 rounded-lg bg-white/5">
                <p className="font-bold text-sm">{edu.degree}</p>
                <p className="text-xs opacity-70">{edu.institution}</p>
              </div>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'contact' && showContact) {
      return (
        <section id="stream-contact" key="contact" className="p-6 rounded-xl bg-white/5 border border-white/10">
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
      className="min-h-full pb-12"
    >
      <header className="px-6 py-4 flex items-center justify-between border-b border-white/10">
        <span className="text-lg font-black tracking-widest uppercase" style={{ color: colors.primary }}>
          {(profile?.username || 'PORTFOLIO').toUpperCase()}FLIX
        </span>
        <span className="text-xs opacity-75">{profile?.fullName}</span>
      </header>

      <div className="max-w-6xl mx-auto px-6 space-y-10 pt-2">
        {sectionOrder.map((k) => renderSection(k))}
      </div>
    </div>
  );
}
