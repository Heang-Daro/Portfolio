import { RevealOnScroll, formatDateRange, getInitials } from './layoutUtils.jsx';

export function LuxeSerifLayout({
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
  const serif = `${typography?.headingFont || 'Playfair Display'}, Georgia, 'Times New Roman', serif`;
  const gold = colors.accent;

  const Ornament = () => (
    <div className="flex items-center justify-center gap-3" aria-hidden="true">
      <span className="h-px w-16" style={{ backgroundColor: `${gold}99` }} />
      <span className="h-2 w-2 rotate-45" style={{ backgroundColor: gold }} />
      <span className="h-px w-16" style={{ backgroundColor: `${gold}99` }} />
    </div>
  );

  const Title = ({ children, eyebrow }) => (
    <div className="text-center space-y-3 mb-10">
      <p className="text-[11px] uppercase tracking-[.35em]" style={{ color: gold }}>{eyebrow}</p>
      <h2 className="text-4xl sm:text-5xl italic" style={{ fontFamily: serif, color: colors.primary }}>{children}</h2>
      <Ornament />
    </div>
  );

  const renderSection = (key) => {
    if (key === 'experience' && showExp) {
      return (
        <section key="experience">
          <Title eyebrow="Career">Experience</Title>
          <div className="space-y-10 max-w-3xl mx-auto">
            {experience.map((exp) => (
              <article key={exp._id} className="grid grid-cols-1 sm:grid-cols-[180px_1fr] gap-3 sm:gap-8">
                <p className="text-xs uppercase tracking-[.2em] sm:text-right pt-2" style={{ color: gold }}>
                  {formatDateRange(exp.startDate, exp.endDate, exp.isCurrent)}
                </p>
                <div className="sm:border-l sm:pl-8 space-y-1.5" style={{ borderColor: `${gold}66` }}>
                  <h3 className="text-2xl" style={{ fontFamily: serif, color: colors.primary }}>{exp.position}</h3>
                  <p className="text-sm italic opacity-80">{exp.company}{exp.employmentType ? ` · ${exp.employmentType}` : ''}</p>
                  {exp.description && <p className="text-[15px] leading-relaxed opacity-80 pt-1">{exp.description}</p>}
                </div>
              </article>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'education' && showEdu) {
      return (
        <section key="education">
          <Title eyebrow="Studies">Education</Title>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {education.map((edu) => (
              <article key={edu._id} className="text-center p-8 border" style={{ borderColor: `${gold}55`, backgroundColor: colors.surface }}>
                <h3 className="text-xl" style={{ fontFamily: serif, color: colors.primary }}>{edu.degree}</h3>
                {edu.fieldOfStudy && <p className="text-sm italic opacity-75 mt-1">{edu.fieldOfStudy}</p>}
                <p className="text-sm mt-3">{edu.institution}</p>
                <p className="text-xs uppercase tracking-[.2em] mt-2" style={{ color: gold }}>{formatDateRange(edu.startDate, edu.endDate)}</p>
              </article>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'skills' && showSkills) {
      return (
        <section key="skills">
          <Title eyebrow="Expertise">Skills</Title>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-4 max-w-3xl mx-auto">
            {skills.map((skill) => (
              <div key={skill._id} className="flex items-baseline gap-3">
                <span className="text-lg shrink-0" style={{ fontFamily: serif }}>{skill.name}</span>
                <span className="flex-1 border-b border-dotted translate-y-[-4px]" style={{ borderColor: `${gold}88` }} />
                <span className="text-xs uppercase tracking-[.15em] shrink-0" style={{ color: gold }}>{skill.proficiencyLevel || skill.category}</span>
              </div>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'projects' && showProjects) {
      return (
        <section key="projects">
          <Title eyebrow="Portfolio">Selected Works</Title>
          <div className="space-y-16 max-w-5xl mx-auto">
            {projects.map((proj, index) => (
              <article
                key={proj._id}
                className={`grid grid-cols-1 md:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? 'md:[&>*:first-child]:order-2' : ''}`}
              >
                {proj.thumbnailUrl ? (
                  <div className="p-3 border" style={{ borderColor: `${gold}66`, backgroundColor: colors.surface }}>
                    <img src={proj.thumbnailUrl} alt={proj.title} className="w-full aspect-[4/3] object-cover" />
                  </div>
                ) : (
                  <div />
                )}
                <div className="space-y-4 text-center md:text-left">
                  <p className="text-xs uppercase tracking-[.3em]" style={{ color: gold }}>No. {String(index + 1).padStart(2, '0')}</p>
                  <h3 className="text-3xl" style={{ fontFamily: serif, color: colors.primary }}>{proj.title}</h3>
                  <p className="leading-relaxed opacity-80">{proj.description}</p>
                  {proj.technologies?.length > 0 && <p className="text-sm italic opacity-70">{proj.technologies.join(', ')}</p>}
                  {(proj.liveDemoUrl || proj.githubUrl) && (
                    <div className="flex gap-6 justify-center md:justify-start text-xs uppercase tracking-[.25em] pt-2">
                      {proj.liveDemoUrl && (
                        <a href={proj.liveDemoUrl} target="_blank" rel="noreferrer" onClick={() => onProjectClick?.(proj._id)} className="border-b pb-1" style={{ borderColor: gold, color: colors.primary }}>
                          View Project
                        </a>
                      )}
                      {proj.githubUrl && (
                        <a href={proj.githubUrl} target="_blank" rel="noreferrer" onClick={() => onProjectClick?.(proj._id)} className="border-b pb-1 opacity-70" style={{ borderColor: `${gold}88` }}>
                          Source
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'contact' && showContact) {
      return (
        <section key="contact">
          <Title eyebrow="Correspondence">Get in Touch</Title>
          <div className="max-w-2xl mx-auto p-8 border" style={{ borderColor: `${gold}55`, backgroundColor: colors.surface }}>
            {contactSection}
          </div>
        </section>
      );
    }

    return null;
  };

  return (
    <div
      className="min-h-full"
      style={{
        backgroundColor: colors.background,
        color: colors.text,
        fontFamily: `${typography?.bodyFont || 'DM Sans'}, system-ui, sans-serif`,
      }}
    >
      <div className="h-1.5" style={{ backgroundColor: colors.primary }} />
      {showAbout && (
        <header className="relative px-6 pt-16 pb-20 text-center">
          <div className="absolute inset-6 sm:inset-10 border pointer-events-none" style={{ borderColor: `${gold}55` }} />
          <div className="relative max-w-3xl mx-auto space-y-6">
            <p className="text-[11px] uppercase tracking-[.4em]" style={{ color: gold }}>Portfolio · {new Date().getFullYear()}</p>
            {profile?.profilePhotoUrl ? (
              <div className="mx-auto h-36 w-36 rounded-full p-1.5 border" style={{ borderColor: gold }}>
                <img src={profile.profilePhotoUrl} alt={profile.fullName} className="h-full w-full rounded-full object-cover" />
              </div>
            ) : (
              <div
                className="mx-auto h-36 w-36 rounded-full border flex items-center justify-center text-4xl italic"
                style={{ borderColor: gold, fontFamily: serif, color: colors.primary }}
              >
                {getInitials(profile?.fullName)}
              </div>
            )}
            <h1 className="text-5xl sm:text-7xl leading-tight" style={{ fontFamily: serif, color: colors.primary }}>
              {profile?.fullName || 'Your Name'}
            </h1>
            <Ornament />
            {profile?.professionalTitle && (
              <p className="text-sm sm:text-base uppercase tracking-[.3em]">{profile.professionalTitle}</p>
            )}
            {profile?.bio && (
              <p className="text-lg italic leading-relaxed opacity-80 max-w-2xl mx-auto" style={{ fontFamily: serif }}>
                “{profile.bio}”
              </p>
            )}
            {(profile?.location || activeSocials.length > 0) && (
              <div className="flex flex-wrap justify-center items-center gap-x-5 gap-y-2 text-xs uppercase tracking-[.2em] pt-2">
                {profile?.location && <span className="opacity-70">{profile.location}</span>}
                {activeSocials.map((s) => (
                  <a key={s.key} href={profile.socialLinks[s.key]} target="_blank" rel="noreferrer" style={{ color: gold }} className="hover:underline">
                    {s.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </header>
      )}

      <main className="px-5 sm:px-8 pb-20 space-y-24">
        {sectionOrder.map((key) => {
          const content = renderSection(key);
          return content ? (
            <RevealOnScroll key={key} disabled={disableReveal}>
              {content}
            </RevealOnScroll>
          ) : null;
        })}
      </main>
    </div>
  );
}
