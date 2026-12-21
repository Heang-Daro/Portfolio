import { ArrowUpRight } from 'lucide-react';

export function MagazineLayout({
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
  const headingFont = `${typography.headingFont}, Georgia, serif`;

  const renderSection = (key) => {
    if (key === 'about' && showAbout) {
      return (
        <header key="about" className="border-b-4 pb-8 space-y-6" style={{ borderColor: colors.text }}>
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.25em] opacity-70 border-b pb-3" style={{ borderColor: `${colors.text}22` }}>
            <span>PORTFOLIO EDITION</span>
            <span>@{profile?.username || 'editorial'}</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-[1fr_280px] gap-8 items-end">
            <div>
              <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-[0.95]" style={{ fontFamily: headingFont }}>
                {profile?.fullName || 'Editorial Portfolio'}
              </h1>
              {profile?.professionalTitle && (
                <p className="text-xl italic mt-3" style={{ color: colors.primary, fontFamily: headingFont }}>
                  {profile.professionalTitle}
                </p>
              )}
            </div>
            <div className="space-y-3 text-sm opacity-85">
              {profile?.bio && <p className="leading-relaxed">{profile.bio}</p>}
              <div className="flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-wider">
                {activeSocials.map((s) => {
                  const Icon = s.icon;
                  return (
                    <a key={s.key} href={profile.socialLinks[s.key]} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 underline">
                      <Icon className="h-3.5 w-3.5 shrink-0" />
                      {s.label}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </header>
      );
    }

    if (key === 'projects' && showProjects) {
      return (
        <section key="projects" className="space-y-6">
          <h2 className="text-xs uppercase tracking-[0.25em] font-bold" style={{ color: colors.primary }}>
            Case Studies
          </h2>
          <div className="space-y-8">
            {projects.map((proj, idx) => (
              <article
                key={proj._id}
                className="grid grid-cols-1 md:grid-cols-12 gap-6 pb-8 border-b items-center"
                style={{ borderColor: `${colors.text}20` }}
              >
                <div className="md:col-span-5">
                  {proj.thumbnailUrl ? (
                    <img src={proj.thumbnailUrl} alt={proj.title} className="w-full aspect-video object-cover" />
                  ) : (
                    <div
                      className="w-full aspect-video flex items-center justify-center text-4xl font-black"
                      style={{ backgroundColor: colors.primary, color: '#ffffff', fontFamily: headingFont }}
                    >
                      0{idx + 1}
                    </div>
                  )}
                </div>
                <div className="md:col-span-7 space-y-3">
                  <span className="text-xs font-bold uppercase tracking-widest opacity-60">
                    Case Study 0{idx + 1}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold" style={{ fontFamily: headingFont }}>
                    {proj.title}
                  </h3>
                  <p className="text-sm sm:text-base opacity-85 leading-relaxed">{proj.description}</p>
                  <div className="flex flex-wrap gap-4 pt-2 text-xs font-bold uppercase tracking-wider">
                    {proj.liveDemoUrl && (
                      <a
                        href={proj.liveDemoUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => onProjectClick?.(proj._id)}
                        className="inline-flex items-center gap-1 underline"
                        style={{ color: colors.primary }}
                      >
                        Read / Demo <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {proj.githubUrl && (
                      <a href={proj.githubUrl} target="_blank" rel="noreferrer" onClick={() => onProjectClick?.(proj._id)} className="underline">
                        Source
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'experience' && showExp) {
      return (
        <section key="experience" className="space-y-4">
          <h2 className="text-xs uppercase tracking-[0.25em] font-bold" style={{ color: colors.primary }}>
            Career Columns
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {experience.map((exp) => (
              <div key={exp._id} className="border-t-2 pt-4" style={{ borderColor: colors.text }}>
                <p className="text-xs opacity-65">{exp.startDate?.slice(0, 4)} — {exp.isCurrent ? 'Present' : exp.endDate?.slice(0, 4)}</p>
                <h3 className="text-lg font-bold mt-1" style={{ fontFamily: headingFont }}>{exp.position}</h3>
                <p className="text-sm italic opacity-80">{exp.company}</p>
                {exp.description && <p className="text-sm opacity-80 mt-2">{exp.description}</p>}
              </div>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'skills' && showSkills) {
      return (
        <section key="skills" className="border-y py-6 space-y-2" style={{ borderColor: `${colors.text}25` }}>
          <h2 className="text-xs uppercase tracking-[0.25em] font-bold" style={{ color: colors.primary }}>
            Disciplines
          </h2>
          <p className="text-base font-medium" style={{ fontFamily: headingFont }}>
            {skills.map((s) => s.name).join('  /  ')}
          </p>
        </section>
      );
    }

    if (key === 'education' && showEdu) {
      return (
        <section key="education" className="space-y-3">
          <h2 className="text-xs uppercase tracking-[0.25em] font-bold" style={{ color: colors.primary }}>
            Education
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {education.map((edu) => (
              <div key={edu._id}>
                <p className="font-bold text-sm">{edu.degree}</p>
                <p className="text-xs opacity-75">{edu.institution}</p>
              </div>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'contact' && showContact) {
      return (
        <section key="contact" className="p-6 sm:p-8 border-2" style={{ borderColor: colors.text, backgroundColor: colors.surface }}>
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
      className="min-h-full py-10 px-5 sm:px-10"
    >
      <div className="max-w-5xl mx-auto space-y-12">
        {sectionOrder.map((k) => renderSection(k))}
      </div>
    </div>
  );
}
