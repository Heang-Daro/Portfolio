import { RevealOnScroll, formatDateRange, getContrastText, getInitials } from './layoutUtils.jsx';

const INK = '#111111';

export function ComicPopLayout({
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
  const heading = `${typography?.headingFont || 'DM Sans'}, 'Arial Black', Impact, sans-serif`;
  const onPrimary = getContrastText(colors.primary);
  const onAccent = getContrastText(colors.accent);
  const halftone = (color, size = 10) => ({
    backgroundImage: `radial-gradient(${color} 22%, transparent 24%)`,
    backgroundSize: `${size}px ${size}px`,
  });
  const panel = {
    backgroundColor: colors.surface,
    border: `4px solid ${INK}`,
    boxShadow: `8px 8px 0 ${INK}`,
  };

  const Title = ({ children, tone = colors.primary }) => (
    <h2
      className="inline-block text-3xl sm:text-5xl font-black uppercase italic px-5 py-2 mb-8 -rotate-2"
      style={{
        fontFamily: heading,
        backgroundColor: tone,
        color: getContrastText(tone),
        border: `4px solid ${INK}`,
        boxShadow: `6px 6px 0 ${INK}`,
      }}
    >
      {children}
    </h2>
  );

  const renderSection = (key) => {
    if (key === 'experience' && showExp) {
      return (
        <section key="experience">
          <Title>Origin Story</Title>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {experience.map((exp, index) => (
              <article key={exp._id} className="relative p-6 pt-10" style={panel}>
                <span
                  className="absolute -top-4 left-4 px-3 py-1 text-xs font-black uppercase"
                  style={{ backgroundColor: colors.accent, color: onAccent, border: `3px solid ${INK}` }}
                >
                  Chapter {index + 1} · {formatDateRange(exp.startDate, exp.endDate, exp.isCurrent)}
                </span>
                <h3 className="text-2xl font-black uppercase" style={{ fontFamily: heading }}>{exp.position}</h3>
                <p className="font-bold" style={{ color: colors.primary }}>@ {exp.company}</p>
                {exp.description && <p className="text-sm mt-3 leading-relaxed">{exp.description}</p>}
              </article>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'education' && showEdu) {
      return (
        <section key="education">
          <Title tone={colors.accent}>Training Arc</Title>
          <div className="flex flex-wrap gap-6">
            {education.map((edu) => (
              <article key={edu._id} className="p-6 w-full sm:w-96" style={panel}>
                <h3 className="text-xl font-black uppercase" style={{ fontFamily: heading }}>{edu.degree}</h3>
                <p className="font-bold mt-1">{edu.institution}</p>
                <p className="text-xs font-bold uppercase mt-2 opacity-70">{formatDateRange(edu.startDate, edu.endDate)}</p>
              </article>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'skills' && showSkills) {
      return (
        <section key="skills">
          <Title>Super Powers</Title>
          <div className="flex flex-wrap gap-4">
            {skills.map((skill, index) => {
              const tone = index % 2 === 0 ? colors.accent : colors.surface;
              return (
                <span
                  key={skill._id}
                  className="px-5 py-3 text-lg font-black uppercase"
                  style={{
                    fontFamily: heading,
                    backgroundColor: tone,
                    color: getContrastText(tone),
                    border: `4px solid ${INK}`,
                    boxShadow: `5px 5px 0 ${INK}`,
                    transform: `rotate(${index % 2 ? 2 : -2}deg)`,
                  }}
                >
                  {skill.name}!
                </span>
              );
            })}
          </div>
        </section>
      );
    }

    if (key === 'projects' && showProjects) {
      return (
        <section key="projects">
          <Title tone={colors.accent}>Epic Missions</Title>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projects.map((proj) => (
              <article key={proj._id} className="flex flex-col" style={panel}>
                <div className="relative aspect-video overflow-hidden" style={{ borderBottom: `4px solid ${INK}`, backgroundColor: colors.primary }}>
                  {proj.thumbnailUrl && <img src={proj.thumbnailUrl} alt={proj.title} className="h-full w-full object-cover" />}
                  <div className="absolute inset-0 opacity-30 mix-blend-multiply" style={halftone(INK, 8)} />
                  {proj.isFeatured && (
                    <span
                      className="absolute top-3 right-3 px-3 py-1 text-sm font-black uppercase rotate-6"
                      style={{ backgroundColor: colors.accent, color: onAccent, border: `3px solid ${INK}` }}
                    >
                      Pow!
                    </span>
                  )}
                </div>
                <div className="p-5 flex-1 flex flex-col gap-3">
                  <h3 className="text-xl font-black uppercase" style={{ fontFamily: heading }}>{proj.title}</h3>
                  <p className="text-sm flex-1">{proj.description}</p>
                  {proj.technologies?.length > 0 && (
                    <p className="text-xs font-black uppercase" style={{ color: colors.primary }}>{proj.technologies.join(' • ')}</p>
                  )}
                  <div className="flex gap-3 pt-1">
                    {proj.liveDemoUrl && (
                      <a
                        href={proj.liveDemoUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => onProjectClick?.(proj._id)}
                        className="px-4 py-2 text-sm font-black uppercase transition hover:-translate-y-0.5"
                        style={{ backgroundColor: colors.primary, color: onPrimary, border: `3px solid ${INK}`, boxShadow: `3px 3px 0 ${INK}` }}
                      >
                        Zap it
                      </a>
                    )}
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => onProjectClick?.(proj._id)}
                        className="px-4 py-2 text-sm font-black uppercase"
                        style={{ border: `3px solid ${INK}` }}
                      >
                        Code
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

    if (key === 'contact' && showContact) {
      return (
        <section key="contact">
          <Title>Call for Backup</Title>
          <div className="p-6 sm:p-8 max-w-2xl" style={panel}>{contactSection}</div>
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
        fontFamily: `${typography?.bodyFont || 'Inter'}, system-ui, sans-serif`,
      }}
    >
      {showAbout && (
        <header className="relative px-6 sm:px-10 py-16" style={{ borderBottom: `6px solid ${INK}` }}>
          <div className="absolute inset-0 opacity-25" style={halftone(colors.primary, 14)} aria-hidden="true" />
          <div className="relative max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[1fr_auto] gap-10 items-center">
            <div className="space-y-6">
              <div
                className="relative inline-block max-w-xl px-6 py-4 text-lg font-bold"
                style={{ backgroundColor: '#ffffff', color: INK, border: `4px solid ${INK}`, borderRadius: '28px' }}
              >
                {profile?.bio || `Hi! I'm ${profile?.fullName || 'a creator'}.`}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-5 left-12 h-8 w-8 rotate-45"
                  style={{ backgroundColor: '#ffffff', borderRight: `4px solid ${INK}`, borderBottom: `4px solid ${INK}` }}
                />
              </div>
              <h1
                className="text-6xl sm:text-8xl font-black uppercase italic leading-[.9] tracking-tight"
                style={{
                  fontFamily: heading,
                  color: colors.accent,
                  WebkitTextStroke: `3px ${INK}`,
                  textShadow: `6px 6px 0 ${INK}`,
                }}
              >
                {profile?.fullName || 'Your Name'}
              </h1>
              {profile?.professionalTitle && (
                <p
                  className="inline-block px-4 py-2 text-xl font-black uppercase"
                  style={{ backgroundColor: colors.primary, color: onPrimary, border: `4px solid ${INK}`, boxShadow: `5px 5px 0 ${INK}` }}
                >
                  {profile.professionalTitle}
                </p>
              )}
              {activeSocials.length > 0 && (
                <div className="flex flex-wrap gap-3 pt-2">
                  {activeSocials.map((s) => {
                    const Icon = s.icon;
                    return (
                      <a
                        key={s.key}
                        href={profile.socialLinks[s.key]}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={s.label}
                        className="h-12 w-12 flex items-center justify-center transition hover:-translate-y-1"
                        style={{ backgroundColor: colors.surface, border: `3px solid ${INK}`, boxShadow: `4px 4px 0 ${INK}`, color: INK }}
                      >
                        <Icon className="h-5 w-5" />
                      </a>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="relative mx-auto">
              <div
                aria-hidden="true"
                className="absolute -inset-8"
                style={{
                  backgroundColor: colors.accent,
                  clipPath:
                    'polygon(50% 0%, 61% 18%, 82% 8%, 78% 30%, 100% 35%, 82% 50%, 100% 66%, 78% 70%, 82% 92%, 61% 82%, 50% 100%, 39% 82%, 18% 92%, 22% 70%, 0% 66%, 18% 50%, 0% 35%, 22% 30%, 18% 8%, 39% 18%)',
                }}
              />
              {profile?.profilePhotoUrl ? (
                <img
                  src={profile.profilePhotoUrl}
                  alt={profile.fullName}
                  className="relative h-56 w-56 rounded-full object-cover"
                  style={{ border: `6px solid ${INK}` }}
                />
              ) : (
                <div
                  className="relative h-56 w-56 rounded-full flex items-center justify-center text-6xl font-black"
                  style={{ border: `6px solid ${INK}`, backgroundColor: colors.surface, fontFamily: heading }}
                >
                  {getInitials(profile?.fullName)}
                </div>
              )}
            </div>
          </div>
        </header>
      )}

      <main className="max-w-6xl mx-auto px-6 sm:px-10 py-16 space-y-20">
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
