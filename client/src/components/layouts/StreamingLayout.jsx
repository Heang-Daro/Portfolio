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
  showAbout,
  showExp,
  showEdu,
  showSkills,
  showProjects,
  showContact,
}) {
  const heroProject = projects.find((p) => p.isFeatured) || projects[0];

  return (
    <div
      style={{
        backgroundColor: colors.background,
        color: colors.text,
        fontFamily: `${typography.bodyFont}, system-ui, sans-serif`,
      }}
      className="min-h-full pb-12"
    >
      {/* Streaming Top Nav */}
      <header className="px-6 py-4 flex items-center justify-between border-b border-white/10">
        <span className="text-lg font-black tracking-widest uppercase" style={{ color: colors.primary }}>
          {(profile?.username || 'PORTFOLIO').toUpperCase()}FLIX
        </span>
        <span className="text-xs opacity-75">{profile?.fullName}</span>
      </header>

      {/* Featured Hero Banner */}
      {showAbout && (
        <section className="px-6 py-12 max-w-6xl mx-auto space-y-4 border-b border-white/10">
          <p className="text-xs font-bold uppercase tracking-widest" style={{ color: colors.primary }}>
            {profile?.professionalTitle || 'Featured Creator'}
          </p>
          <h1
            className="text-4xl sm:text-6xl font-black tracking-tight"
            style={{ fontFamily: `${typography.headingFont}, system-ui, sans-serif` }}
          >
            {heroProject ? heroProject.title : profile?.fullName}
          </h1>
          <p className="text-sm sm:text-base opacity-80 max-w-2xl">
            {heroProject?.description || profile?.bio}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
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
          </div>
        </section>
      )}

      <div className="max-w-6xl mx-auto px-6 py-8 space-y-10">
        {showProjects && (
          <section className="space-y-4">
            <h2 className="text-lg font-bold">My Projects</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {projects.map((proj, idx) => (
                <article
                  key={proj._id}
                  className="rounded-xl overflow-hidden border border-white/10 transition-transform hover:scale-[1.02]"
                  style={{ backgroundColor: colors.surface }}
                >
                  {proj.thumbnailUrl ? (
                    <img src={proj.thumbnailUrl} alt={proj.title} className="w-full h-40 object-cover" />
                  ) : (
                    <div
                      className="w-full h-40 flex items-center justify-center font-black text-xl"
                      style={{ backgroundColor: idx % 2 === 0 ? `${colors.primary}44` : `${colors.accent}44` }}
                    >
                      {proj.title}
                    </div>
                  )}
                  <div className="p-4 space-y-1.5">
                    <h3 className="font-bold text-base">{proj.title}</h3>
                    <p className="text-xs opacity-75 line-clamp-2">{proj.description}</p>
                    {proj.liveDemoUrl && (
                      <a
                        href={proj.liveDemoUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => onProjectClick?.(proj._id)}
                        className="inline-block text-xs font-bold pt-1"
                        style={{ color: colors.accent }}
                      >
                        Watch Demo ▶
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {showSkills && (
          <section className="space-y-3">
            <h2 className="text-lg font-bold">Tech Stack</h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((s) => (
                <span key={s._id} className="text-xs px-3 py-1.5 rounded bg-white/10 font-medium">
                  {s.name}
                </span>
              ))}
            </div>
          </section>
        )}

        {(showExp || showEdu) && (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {showExp && (
              <div className="space-y-3">
                <h2 className="text-lg font-bold">Experience</h2>
                {experience.map((exp) => (
                  <div key={exp._id} className="p-4 rounded-lg bg-white/5">
                    <p className="font-bold text-sm">{exp.position} · {exp.company}</p>
                    <p className="text-xs opacity-70">{exp.startDate?.slice(0, 7)}</p>
                  </div>
                ))}
              </div>
            )}
            {showEdu && (
              <div className="space-y-3">
                <h2 className="text-lg font-bold">Education</h2>
                {education.map((edu) => (
                  <div key={edu._id} className="p-4 rounded-lg bg-white/5">
                    <p className="font-bold text-sm">{edu.degree}</p>
                    <p className="text-xs opacity-70">{edu.institution}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}

        {showContact && (
          <section id="stream-contact" className="p-6 rounded-xl bg-white/5 border border-white/10">
            {contactSection}
          </section>
        )}
      </div>
    </div>
  );
}
