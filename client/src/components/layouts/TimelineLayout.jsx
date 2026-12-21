import { Briefcase, Code2, ExternalLink, Github, GraduationCap, Mail, MapPin } from 'lucide-react';

export function TimelineLayout({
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
  // Resume Timeline defaults to education & experience first unless customized
  const orderedKeys =
    sectionOrder.join(',') === 'about,experience,education,skills,projects,contact'
      ? ['about', 'experience', 'education', 'skills', 'projects', 'contact']
      : sectionOrder;

  const renderSection = (key) => {
    if (key === 'about' && showAbout) {
      return (
        <header key="about" className="pb-8 border-b-2" style={{ borderColor: `${colors.primary}44` }}>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              {profile?.profilePhotoUrl && (
                <img
                  src={profile.profilePhotoUrl}
                  alt={profile.fullName}
                  className="h-16 w-16 rounded-full object-cover border-2"
                  style={{ borderColor: colors.primary }}
                />
              )}
              <div>
                <h1
                  className="text-3xl sm:text-4xl font-bold tracking-tight"
                  style={{ fontFamily: `${typography.headingFont}, system-ui, sans-serif` }}
                >
                  {profile?.fullName || 'Portfolio Owner'}
                </h1>
                {profile?.professionalTitle && (
                  <p className="text-base font-semibold mt-0.5" style={{ color: colors.primary }}>
                    {profile.professionalTitle}
                  </p>
                )}
              </div>
            </div>
            <div className="flex flex-wrap gap-3 text-xs opacity-80">
              {profile?.location && (
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" style={{ color: colors.primary }} />
                  {profile.location}
                </span>
              )}
              {profile?.emailVisible && profile?.publicEmail && (
                <a href={`mailto:${profile.publicEmail}`} className="inline-flex items-center gap-1 underline underline-offset-4">
                  <Mail className="h-3.5 w-3.5" style={{ color: colors.primary }} />
                  {profile.publicEmail}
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
                    className="inline-flex items-center gap-1 underline underline-offset-4"
                    style={{ color: colors.accent }}
                  >
                    <Icon className="h-3.5 w-3.5 shrink-0" />
                    {s.label}
                  </a>
                );
              })}
            </div>
          </div>
          {profile?.bio && <p className="mt-4 text-sm sm:text-base opacity-85 leading-relaxed">{profile.bio}</p>}
        </header>
      );
    }

    if (key === 'experience' && showExp) {
      return (
        <section key="experience" className="space-y-4">
          <h2 className="text-lg font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: colors.primary }}>
            <Briefcase className="h-4 w-4" /> Work Experience
          </h2>
          <div className="relative pl-7 space-y-6 border-l-2 ml-2" style={{ borderColor: colors.primary }}>
            {experience.map((exp) => (
              <div key={exp._id} className="relative">
                <span
                  className="absolute -left-[37px] top-1.5 h-4 w-4 rounded-full border-4"
                  style={{ backgroundColor: colors.primary, borderColor: colors.background }}
                />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-bold">{exp.position}</h3>
                  <span className="text-xs font-semibold opacity-70 tabular-nums">
                    {exp.startDate?.slice(0, 7)} – {exp.isCurrent ? 'Present' : exp.endDate?.slice(0, 7)}
                  </span>
                </div>
                <p className="text-sm font-medium opacity-80">{exp.company}{exp.location ? ` · ${exp.location}` : ''}</p>
                {exp.description && <p className="text-sm opacity-80 mt-1.5 leading-relaxed">{exp.description}</p>}
              </div>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'education' && showEdu) {
      return (
        <section key="education" className="space-y-4">
          <h2 className="text-lg font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: colors.primary }}>
            <GraduationCap className="h-4 w-4" /> Education
          </h2>
          <div className="relative pl-7 space-y-5 border-l-2 ml-2" style={{ borderColor: colors.accent }}>
            {education.map((edu) => (
              <div key={edu._id} className="relative">
                <span
                  className="absolute -left-[37px] top-1.5 h-4 w-4 rounded-full border-4"
                  style={{ backgroundColor: colors.accent, borderColor: colors.background }}
                />
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-bold">
                    {edu.degree}{edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ''}
                  </h3>
                  <span className="text-xs font-semibold opacity-70 tabular-nums">
                    {edu.startDate?.slice(0, 4)} – {edu.isCurrent ? 'Present' : edu.endDate?.slice(0, 4)}
                  </span>
                </div>
                <p className="text-sm opacity-80">{edu.institution}</p>
              </div>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'skills' && showSkills) {
      return (
        <section key="skills" className="space-y-3">
          <h2 className="text-lg font-bold uppercase tracking-wider flex items-center gap-2" style={{ color: colors.primary }}>
            <Code2 className="h-4 w-4" /> Skills
          </h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill._id}
                className="text-xs px-3 py-1.5 rounded-md border font-medium"
                style={{ backgroundColor: colors.surface, borderColor: `${colors.text}20` }}
              >
                {skill.name} ({skill.proficiencyLevel})
              </span>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'projects' && showProjects) {
      return (
        <section key="projects" className="space-y-4">
          <h2 className="text-lg font-bold uppercase tracking-wider" style={{ color: colors.primary }}>
            Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {projects.map((proj) => (
              <article
                key={proj._id}
                className="p-5 rounded-xl border space-y-2.5 flex flex-col justify-between"
                style={{ backgroundColor: colors.surface, borderColor: `${colors.text}1f` }}
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-bold text-base">{proj.title}</h3>
                    <div className="flex items-center gap-2 shrink-0">
                      {proj.githubUrl && (
                        <a
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={() => onProjectClick?.(proj._id)}
                          className="opacity-75 hover:opacity-100"
                          aria-label="Source code"
                        >
                          <Github className="h-4 w-4" />
                        </a>
                      )}
                      {proj.liveDemoUrl && (
                        <a
                          href={proj.liveDemoUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={() => onProjectClick?.(proj._id)}
                          style={{ color: colors.primary }}
                          aria-label="Live demo"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                    </div>
                  </div>
                  <p className="text-sm opacity-80">{proj.description}</p>
                </div>
                {proj.technologies?.length > 0 && (
                  <p className="text-xs opacity-65 pt-1">{proj.technologies.join(' · ')}</p>
                )}
              </article>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'contact' && showContact) {
      return (
        <section key="contact" className="p-6 rounded-xl border" style={{ backgroundColor: colors.surface, borderColor: `${colors.text}1f` }}>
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
      className="min-h-full py-10 px-5 sm:px-8"
    >
      <div className="max-w-4xl mx-auto space-y-10">
        {orderedKeys.map((k) => renderSection(k))}
      </div>
    </div>
  );
}
