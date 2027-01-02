import { RevealOnScroll, formatDateRange, getInitials } from './layoutUtils.jsx';

const LEVELS = { Beginner: 35, Intermediate: 60, Advanced: 82, Expert: 96 };

function Brackets({ color }) {
  const base = 'absolute h-4 w-4 pointer-events-none';
  return (
    <>
      <span aria-hidden="true" className={`${base} -top-px -left-px border-t-2 border-l-2`} style={{ borderColor: color }} />
      <span aria-hidden="true" className={`${base} -top-px -right-px border-t-2 border-r-2`} style={{ borderColor: color }} />
      <span aria-hidden="true" className={`${base} -bottom-px -left-px border-b-2 border-l-2`} style={{ borderColor: color }} />
      <span aria-hidden="true" className={`${base} -bottom-px -right-px border-b-2 border-r-2`} style={{ borderColor: color }} />
    </>
  );
}

export function CyberHudLayout({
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
  const mono = `${typography?.bodyFont || 'JetBrains Mono'}, ui-monospace, monospace`;
  const heading = `${typography?.headingFont || 'JetBrains Mono'}, ui-monospace, monospace`;
  const frame = {
    position: 'relative',
    backgroundColor: `${colors.surface}d9`,
    border: `1px solid ${colors.primary}40`,
  };

  const Panel = ({ children, className = '' }) => (
    <div className={`p-5 ${className}`} style={frame}>
      <Brackets color={colors.primary} />
      {children}
    </div>
  );

  const visibleMap = { experience: showExp, education: showEdu, skills: showSkills, projects: showProjects, contact: showContact };
  const visibleKeys = sectionOrder.filter((k) => visibleMap[k]);
  const Title = ({ children, section }) => (
    <div className="flex items-center gap-3 mb-5 text-xs uppercase tracking-[.3em]">
      <span style={{ color: colors.accent }}>[{String(visibleKeys.indexOf(section) + 1).padStart(2, '0')}]</span>
      <h2 className="text-lg font-bold" style={{ fontFamily: heading, color: colors.primary }}>{children}</h2>
      <span className="flex-1 h-px" style={{ background: `linear-gradient(90deg, ${colors.primary}88, transparent)` }} />
    </div>
  );

  const renderSection = (key) => {
    if (key === 'experience' && showExp) {
      return (
        <section key="experience">
          <Title section="experience">Mission_Log</Title>
          <div className="space-y-4">
            {experience.map((exp) => (
              <Panel key={exp._id}>
                <div className="flex flex-wrap justify-between gap-2 text-xs uppercase tracking-widest">
                  <span style={{ color: colors.accent }}>&gt; {exp.company}</span>
                  <span className="opacity-60">{formatDateRange(exp.startDate, exp.endDate, exp.isCurrent)}</span>
                </div>
                <h3 className="text-lg font-bold mt-2">{exp.position}</h3>
                {exp.description && <p className="text-sm opacity-75 mt-2 leading-relaxed">{exp.description}</p>}
              </Panel>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'education' && showEdu) {
      return (
        <section key="education">
          <Title section="education">Training_Data</Title>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {education.map((edu) => (
              <Panel key={edu._id}>
                <h3 className="font-bold">{edu.degree}</h3>
                <p className="text-sm opacity-80 mt-1">{edu.institution}</p>
                <p className="text-xs mt-2" style={{ color: colors.accent }}>{formatDateRange(edu.startDate, edu.endDate)}</p>
              </Panel>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'skills' && showSkills) {
      return (
        <section key="skills">
          <Title section="skills">System_Modules</Title>
          <Panel>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-4">
              {skills.map((skill) => {
                const level = LEVELS[skill.proficiencyLevel] || 70;
                return (
                  <div key={skill._id} className="space-y-1.5">
                    <div className="flex justify-between text-xs uppercase tracking-widest">
                      <span>{skill.name}</span>
                      <span style={{ color: colors.accent }}>{level}%</span>
                    </div>
                    <div className="h-2 flex gap-0.5">
                      {Array.from({ length: 20 }, (_, i) => (
                        <span
                          key={i}
                          className="flex-1"
                          style={{ backgroundColor: i < Math.round(level / 5) ? colors.primary : `${colors.primary}1f` }}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </Panel>
        </section>
      );
    }

    if (key === 'projects' && showProjects) {
      return (
        <section key="projects">
          <Title section="projects">Deployed_Units</Title>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {projects.map((proj, index) => (
              <div key={proj._id} className="flex flex-col" style={frame}>
                <Brackets color={colors.primary} />
                {proj.thumbnailUrl && (
                  <div className="relative aspect-video overflow-hidden" style={{ borderBottom: `1px solid ${colors.primary}40` }}>
                    <img src={proj.thumbnailUrl} alt={proj.title} className="h-full w-full object-cover opacity-80" />
                    <div
                      className="absolute inset-0"
                      style={{ backgroundImage: `repeating-linear-gradient(0deg, ${colors.background}55 0 1px, transparent 1px 3px)` }}
                    />
                    <span className="absolute top-2 left-2 text-[10px] px-1.5 py-0.5 uppercase tracking-widest" style={{ backgroundColor: colors.background, color: colors.accent }}>
                      Unit_{String(index + 1).padStart(3, '0')}
                    </span>
                  </div>
                )}
                <div className="p-4 flex-1 flex flex-col gap-2">
                  <h3 className="font-bold uppercase tracking-wide">{proj.title}</h3>
                  <p className="text-xs opacity-75 flex-1 leading-relaxed">{proj.description}</p>
                  {proj.technologies?.length > 0 && (
                    <p className="text-[11px] uppercase tracking-widest" style={{ color: colors.accent }}>{proj.technologies.join(' / ')}</p>
                  )}
                  <div className="flex gap-3 text-xs uppercase tracking-widest pt-1">
                    {proj.liveDemoUrl && (
                      <a
                        href={proj.liveDemoUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => onProjectClick?.(proj._id)}
                        className="px-3 py-1.5"
                        style={{ border: `1px solid ${colors.primary}`, color: colors.primary }}
                      >
                        Engage ▸
                      </a>
                    )}
                    {proj.githubUrl && (
                      <a href={proj.githubUrl} target="_blank" rel="noreferrer" onClick={() => onProjectClick?.(proj._id)} className="px-3 py-1.5 opacity-70" style={{ border: `1px solid ${colors.text}40` }}>
                        Source
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'contact' && showContact) {
      return (
        <section key="contact">
          <Title section="contact">Open_Channel</Title>
          <Panel className="sm:p-8 max-w-2xl">{contactSection}</Panel>
        </section>
      );
    }

    return null;
  };

  return (
    <div
      className="min-h-full overflow-hidden relative"
      style={{
        backgroundColor: colors.background,
        color: colors.text,
        fontFamily: mono,
        backgroundImage: `linear-gradient(${colors.primary}0d 1px, transparent 1px), linear-gradient(90deg, ${colors.primary}0d 1px, transparent 1px)`,
        backgroundSize: '40px 40px',
      }}
    >
      <div className="flex items-center justify-between px-6 py-2 text-[10px] uppercase tracking-[.3em]" style={{ borderBottom: `1px solid ${colors.primary}33`, color: colors.primary }}>
        <span>● Online — @{profile?.username || 'user'}</span>
        <span className="opacity-70">{profile?.location || 'Sector 07'} // Sys.v2.7</span>
      </div>

      <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10 space-y-14">
        {showAbout && (
          <header className="grid grid-cols-1 md:grid-cols-[auto_1fr] gap-8 items-center">
            <div className="relative mx-auto h-56 w-56 flex items-center justify-center">
              <div aria-hidden="true" className="absolute inset-0 rounded-full border-2 border-dashed" style={{ borderColor: `${colors.primary}88` }} />
              <div aria-hidden="true" className="absolute inset-4 rounded-full border" style={{ borderColor: `${colors.accent}66` }} />
              <div aria-hidden="true" className="absolute left-1/2 top-0 bottom-0 w-px" style={{ backgroundColor: `${colors.primary}33` }} />
              <div aria-hidden="true" className="absolute top-1/2 left-0 right-0 h-px" style={{ backgroundColor: `${colors.primary}33` }} />
              {profile?.profilePhotoUrl ? (
                <img
                  src={profile.profilePhotoUrl}
                  alt={profile.fullName}
                  className="relative h-40 w-40 rounded-full object-cover"
                  style={{ boxShadow: `0 0 30px ${colors.primary}66`, filter: 'saturate(.8) contrast(1.1)' }}
                />
              ) : (
                <div className="relative h-40 w-40 rounded-full flex items-center justify-center text-4xl font-bold" style={{ backgroundColor: colors.surface, color: colors.primary }}>
                  {getInitials(profile?.fullName)}
                </div>
              )}
            </div>
            <Panel className="sm:p-8 space-y-4">
              <p className="text-xs uppercase tracking-[.3em]" style={{ color: colors.accent }}>Identity confirmed</p>
              <h1
                className="text-4xl sm:text-6xl font-bold uppercase tracking-tight"
                style={{ fontFamily: heading, color: colors.primary, textShadow: `0 0 18px ${colors.primary}88` }}
              >
                {profile?.fullName || 'Operator'}
              </h1>
              {profile?.professionalTitle && <p className="text-sm uppercase tracking-[.25em]">Class: {profile.professionalTitle}</p>}
              {profile?.bio && <p className="text-sm opacity-75 leading-relaxed max-w-2xl">&gt; {profile.bio}</p>}
              {activeSocials.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-2">
                  {activeSocials.map((s) => {
                    const Icon = s.icon;
                    return (
                      <a
                        key={s.key}
                        href={profile.socialLinks[s.key]}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-3 py-1.5 text-xs uppercase tracking-widest transition hover:opacity-80"
                        style={{ border: `1px solid ${colors.primary}66`, color: colors.primary }}
                      >
                        <Icon className="h-3.5 w-3.5" /> {s.label}
                      </a>
                    );
                  })}
                </div>
              )}
            </Panel>
          </header>
        )}

        {sectionOrder.map((key) => {
          const content = renderSection(key);
          return content ? (
            <RevealOnScroll key={key} disabled={disableReveal}>
              {content}
            </RevealOnScroll>
          ) : null;
        })}
      </div>
    </div>
  );
}
