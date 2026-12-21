import { Briefcase, Code2, ExternalLink, Github, GraduationCap, Mail, MapPin } from 'lucide-react';

export function SidebarLayout({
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
  const mainSections = sectionOrder.filter((k) => k !== 'about');

  const renderMainSection = (key) => {
    if (key === 'projects' && showProjects) {
      return (
        <section id="sb-projects" key="projects" className="space-y-4">
          <h2 className="text-xl font-bold" style={{ fontFamily: `${typography.headingFont}, system-ui, sans-serif` }}>
            Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {projects.map((proj) => (
              <article
                key={proj._id}
                className="rounded-xl border overflow-hidden flex flex-col justify-between"
                style={{ backgroundColor: colors.surface, borderColor: `${colors.text}1f` }}
              >
                <div>
                  {proj.thumbnailUrl && (
                    <img src={proj.thumbnailUrl} alt={proj.title} className="w-full aspect-video object-cover" />
                  )}
                  <div className="p-5 space-y-2">
                    <h3 className="font-bold text-base">{proj.title}</h3>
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
                      <a href={proj.githubUrl} target="_blank" rel="noreferrer" onClick={() => onProjectClick?.(proj._id)} className="inline-flex items-center gap-1">
                        <Github className="h-3.5 w-3.5" /> Code
                      </a>
                    )}
                    {proj.liveDemoUrl && (
                      <a href={proj.liveDemoUrl} target="_blank" rel="noreferrer" onClick={() => onProjectClick?.(proj._id)} className="inline-flex items-center gap-1" style={{ color: colors.accent }}>
                        <ExternalLink className="h-3.5 w-3.5" /> Demo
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
        <section id="sb-experience" key="experience" className="space-y-4">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Briefcase className="h-5 w-5" style={{ color: colors.primary }} /> Experience
          </h2>
          <div className="space-y-3">
            {experience.map((exp) => (
              <div key={exp._id} className="p-5 rounded-xl border" style={{ backgroundColor: colors.surface, borderColor: `${colors.text}1f` }}>
                <div className="flex flex-wrap justify-between gap-2">
                  <h3 className="font-bold">{exp.position} · {exp.company}</h3>
                  <span className="text-xs opacity-70">{exp.startDate?.slice(0, 7)} — {exp.isCurrent ? 'Present' : exp.endDate?.slice(0, 7)}</span>
                </div>
                {exp.description && <p className="text-sm opacity-80 mt-2">{exp.description}</p>}
              </div>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'skills' && showSkills) {
      return (
        <section id="sb-skills" key="skills" className="space-y-3">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Code2 className="h-5 w-5" style={{ color: colors.primary }} /> Skills
          </h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill._id}
                className="text-xs px-3 py-1.5 rounded-lg border font-medium"
                style={{ backgroundColor: colors.surface, borderColor: `${colors.primary}44` }}
              >
                {skill.name}
              </span>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'education' && showEdu) {
      return (
        <section id="sb-education" key="education" className="space-y-3">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <GraduationCap className="h-5 w-5" style={{ color: colors.primary }} /> Education
          </h2>
          {education.map((edu) => (
            <div key={edu._id} className="p-4 rounded-xl border" style={{ backgroundColor: colors.surface, borderColor: `${colors.text}1f` }}>
              <p className="font-semibold text-sm">{edu.degree}</p>
              <p className="text-xs opacity-75">{edu.institution}</p>
            </div>
          ))}
        </section>
      );
    }

    if (key === 'contact' && showContact) {
      return (
        <section id="sb-contact" key="contact" className="p-6 rounded-xl border" style={{ backgroundColor: colors.surface, borderColor: `${colors.text}1f` }}>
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
      className="min-h-full flex flex-col lg:flex-row"
    >
      {/* Fixed Left Profile Panel on Desktop, Stacked on Mobile */}
      {showAbout && (
        <aside
          className="w-full lg:w-80 lg:min-h-screen lg:sticky lg:top-0 border-b lg:border-b-0 lg:border-r p-6 sm:p-8 flex flex-col justify-between gap-6 shrink-0"
          style={{ backgroundColor: colors.surface, borderColor: `${colors.text}1f` }}
        >
          <div className="space-y-5">
            {profile?.profilePhotoUrl && (
              <img
                src={profile.profilePhotoUrl}
                alt={profile.fullName}
                className="h-24 w-24 rounded-2xl object-cover border-2"
                style={{ borderColor: colors.primary }}
              />
            )}
            <div>
              <h1
                className="text-2xl font-bold tracking-tight"
                style={{ fontFamily: `${typography.headingFont}, system-ui, sans-serif` }}
              >
                {profile?.fullName || 'Portfolio Owner'}
              </h1>
              {profile?.professionalTitle && (
                <p className="text-sm font-medium mt-1" style={{ color: colors.primary }}>
                  {profile.professionalTitle}
                </p>
              )}
            </div>
            {profile?.bio && <p className="text-sm opacity-80 leading-relaxed">{profile.bio}</p>}
            <nav className="hidden lg:flex flex-col gap-2 pt-2 text-xs font-semibold uppercase tracking-wider opacity-75">
              {showProjects && <a href="#sb-projects" className="hover:opacity-100">Projects</a>}
              {showExp && <a href="#sb-experience" className="hover:opacity-100">Experience</a>}
              {showSkills && <a href="#sb-skills" className="hover:opacity-100">Skills</a>}
              {showEdu && <a href="#sb-education" className="hover:opacity-100">Education</a>}
              {showContact && <a href="#sb-contact" className="hover:opacity-100">Contact</a>}
            </nav>
          </div>

          <div className="space-y-2 text-xs opacity-80">
            {profile?.location && (
              <p className="flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" style={{ color: colors.accent }} /> {profile.location}
              </p>
            )}
            {profile?.emailVisible && profile?.publicEmail && (
              <p className="flex items-center gap-1.5 truncate">
                <Mail className="h-3.5 w-3.5" style={{ color: colors.accent }} /> {profile.publicEmail}
              </p>
            )}
            {activeSocials.length > 0 && (
              <div className="flex flex-wrap gap-2.5 pt-2">
                {activeSocials.map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.key}
                      href={profile.socialLinks[s.key]}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 underline underline-offset-4"
                      style={{ color: colors.accent }}
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      {s.label}
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </aside>
      )}

      <main className="flex-1 p-6 sm:p-10 max-w-4xl space-y-10 min-w-0">
        {mainSections.map((k) => renderMainSection(k))}
      </main>
    </div>
  );
}
