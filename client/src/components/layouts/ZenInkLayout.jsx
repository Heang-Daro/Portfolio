import { RevealOnScroll, formatDateRange, getContrastText, getInitials } from './layoutUtils.jsx';

export function ZenInkLayout({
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
  const serif = `${typography?.headingFont || 'Merriweather'}, Georgia, serif`;
  const seal = colors.primary;
  const onSeal = getContrastText(seal);
  const hairline = `${colors.text}1f`;

  const Title = ({ children }) => (
    <div className="flex items-end gap-4 mb-10">
      <h2 className="text-3xl sm:text-4xl font-light tracking-wide" style={{ fontFamily: serif }}>{children}</h2>
      <span className="mb-3 h-2 w-2 rounded-full" style={{ backgroundColor: seal }} aria-hidden="true" />
    </div>
  );

  const renderSection = (key) => {
    if (key === 'experience' && showExp) {
      return (
        <section key="experience">
          <Title>Path</Title>
          <div>
            {experience.map((exp) => (
              <article key={exp._id} className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-3 py-7 border-t" style={{ borderColor: hairline }}>
                <p className="text-xs tracking-[.2em] uppercase opacity-55 pt-1">{formatDateRange(exp.startDate, exp.endDate, exp.isCurrent)}</p>
                <div className="space-y-2">
                  <h3 className="text-xl" style={{ fontFamily: serif }}>{exp.position}</h3>
                  <p className="text-sm" style={{ color: seal }}>{exp.company}</p>
                  {exp.description && <p className="text-sm leading-loose opacity-75 max-w-2xl">{exp.description}</p>}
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
          <Title>Study</Title>
          <div>
            {education.map((edu) => (
              <article key={edu._id} className="grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-3 py-7 border-t" style={{ borderColor: hairline }}>
                <p className="text-xs tracking-[.2em] uppercase opacity-55 pt-1">{formatDateRange(edu.startDate, edu.endDate)}</p>
                <div>
                  <h3 className="text-xl" style={{ fontFamily: serif }}>{edu.degree}</h3>
                  <p className="text-sm opacity-75 mt-1">{edu.institution}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'skills' && showSkills) {
      return (
        <section key="skills">
          <Title>Practice</Title>
          <ul className="grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-8">
            {skills.map((skill) => (
              <li key={skill._id} className="border-l-2 pl-4 py-1" style={{ borderColor: seal }}>
                <p style={{ fontFamily: serif }}>{skill.name}</p>
                {skill.proficiencyLevel && <p className="text-xs opacity-55 mt-1 tracking-widest uppercase">{skill.proficiencyLevel}</p>}
              </li>
            ))}
          </ul>
        </section>
      );
    }

    if (key === 'projects' && showProjects) {
      return (
        <section key="projects">
          <Title>Works</Title>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-14">
            {projects.map((proj, index) => (
              <article key={proj._id} className={`space-y-4 ${index % 2 === 1 ? 'md:mt-20' : ''}`}>
                {proj.thumbnailUrl && (
                  <div className="overflow-hidden" style={{ backgroundColor: colors.surface }}>
                    <img
                      src={proj.thumbnailUrl}
                      alt={proj.title}
                      className="w-full aspect-[4/3] object-cover transition duration-700 hover:scale-[1.03]"
                      style={{ filter: 'saturate(.55)' }}
                    />
                  </div>
                )}
                <div className="flex gap-4">
                  <span className="text-xs opacity-45 pt-1.5">{String(index + 1).padStart(2, '0')}</span>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-light" style={{ fontFamily: serif }}>{proj.title}</h3>
                    <p className="text-sm leading-loose opacity-75">{proj.description}</p>
                    {proj.technologies?.length > 0 && <p className="text-xs tracking-widest uppercase opacity-50">{proj.technologies.join(' · ')}</p>}
                    {(proj.liveDemoUrl || proj.githubUrl) && (
                      <div className="flex gap-6 text-xs tracking-[.25em] uppercase pt-2">
                        {proj.liveDemoUrl && (
                          <a href={proj.liveDemoUrl} target="_blank" rel="noreferrer" onClick={() => onProjectClick?.(proj._id)} style={{ color: seal }}>
                            View —
                          </a>
                        )}
                        {proj.githubUrl && (
                          <a href={proj.githubUrl} target="_blank" rel="noreferrer" onClick={() => onProjectClick?.(proj._id)} className="opacity-60">
                            Source
                          </a>
                        )}
                      </div>
                    )}
                  </div>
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
          <Title>Letter</Title>
          <div className="max-w-2xl">{contactSection}</div>
        </section>
      );
    }

    return null;
  };

  return (
    <div
      className="min-h-full overflow-hidden"
      style={{
        backgroundColor: colors.background,
        color: colors.text,
        fontFamily: `${typography?.bodyFont || 'DM Sans'}, system-ui, sans-serif`,
      }}
    >
      {showAbout && (
        <header className="relative max-w-6xl mx-auto px-6 sm:px-12 pt-20 pb-24 min-h-[640px] flex items-center">
          {/* Ink brush circle (ensō) */}
          <div
            aria-hidden="true"
            className="absolute right-6 sm:right-16 top-1/2 -translate-y-1/2 h-[420px] w-[420px] rounded-full"
            style={{
              border: `22px solid ${colors.text}`,
              opacity: 0.07,
              clipPath: 'polygon(0 0, 100% 0, 100% 78%, 64% 100%, 0 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="absolute left-3 sm:left-6 top-24 text-xs tracking-[.5em] uppercase opacity-40"
            style={{ writingMode: 'vertical-rl' }}
          >
            {profile?.location || 'Portfolio'}
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-[1fr_auto] gap-12 items-center w-full">
            <div className="space-y-8 max-w-2xl">
              <div className="flex items-center gap-4">
                <span
                  className="h-14 w-14 flex items-center justify-center text-lg font-bold rotate-3"
                  style={{ backgroundColor: seal, color: onSeal, fontFamily: serif, borderRadius: '6px' }}
                  aria-hidden="true"
                >
                  {getInitials(profile?.fullName)}
                </span>
                <span className="h-px w-20" style={{ backgroundColor: hairline }} />
              </div>
              <h1 className="text-5xl sm:text-7xl font-light leading-[1.1] tracking-wide" style={{ fontFamily: serif }}>
                {profile?.fullName || 'Your Name'}
              </h1>
              {profile?.professionalTitle && (
                <p className="text-sm tracking-[.35em] uppercase" style={{ color: seal }}>{profile.professionalTitle}</p>
              )}
              {profile?.bio && <p className="text-base leading-loose opacity-75">{profile.bio}</p>}
              {activeSocials.length > 0 && (
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs tracking-[.25em] uppercase">
                  {activeSocials.map((s) => (
                    <a key={s.key} href={profile.socialLinks[s.key]} target="_blank" rel="noreferrer" className="opacity-70 hover:opacity-100 transition">
                      {s.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
            {profile?.profilePhotoUrl && (
              <div className="relative mx-auto">
                <img
                  src={profile.profilePhotoUrl}
                  alt={profile.fullName}
                  className="h-72 w-56 object-cover"
                  style={{ filter: 'grayscale(1) contrast(1.05)' }}
                />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-4 -right-4 h-12 w-12 rounded-full"
                  style={{ backgroundColor: seal, opacity: 0.9 }}
                />
              </div>
            )}
          </div>
        </header>
      )}

      <main className="max-w-6xl mx-auto px-6 sm:px-12 pb-24 space-y-24">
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
