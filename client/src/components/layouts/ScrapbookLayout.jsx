import { RevealOnScroll, formatDateRange, getInitials } from './layoutUtils.jsx';

const TILTS = ['-2deg', '1.5deg', '-1deg', '2.5deg', '-2.5deg', '1deg'];
const NOTE_TONES = ['#fde68a', '#fbcfe8', '#bbf7d0', '#bfdbfe', '#fed7aa'];

function Tape({ className = '', color = '#ffffff' }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute h-6 w-20 ${className}`}
      style={{ backgroundColor: `${color}99`, boxShadow: '0 1px 2px rgba(0,0,0,.12)' }}
    />
  );
}

export function ScrapbookLayout({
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
  const heading = `${typography?.headingFont || 'Merriweather'}, Georgia, serif`;
  const paper = {
    backgroundColor: colors.surface,
    boxShadow: '0 10px 24px -12px rgba(60,40,20,.45), 0 2px 4px rgba(60,40,20,.15)',
  };

  const Title = ({ children, tone = colors.primary }) => (
    <h2 className="inline-block relative text-3xl sm:text-4xl font-black mb-8 px-1" style={{ fontFamily: heading }}>
      <span
        aria-hidden="true"
        className="absolute left-0 right-0 bottom-1 h-3 -z-0 -rotate-1"
        style={{ backgroundColor: `${tone}66` }}
      />
      <span className="relative">{children}</span>
    </h2>
  );

  const renderSection = (key) => {
    if (key === 'experience' && showExp) {
      return (
        <section key="experience">
          <Title>Where I've worked</Title>
          <div className="space-y-6">
            {experience.map((exp, index) => (
              <article
                key={exp._id}
                className="relative p-6 pt-8 max-w-3xl"
                style={{ ...paper, transform: `rotate(${index % 2 ? '0.6deg' : '-0.6deg'})` }}
              >
                <Tape className="-top-3 left-8 -rotate-3" color={colors.accent} />
                <p className="text-xs font-bold uppercase tracking-widest" style={{ color: colors.primary }}>
                  {formatDateRange(exp.startDate, exp.endDate, exp.isCurrent)}
                </p>
                <h3 className="text-xl font-bold mt-1" style={{ fontFamily: heading }}>
                  {exp.position} <span className="font-normal opacity-70">at {exp.company}</span>
                </h3>
                {exp.description && <p className="text-sm leading-relaxed opacity-80 mt-2">{exp.description}</p>}
              </article>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'education' && showEdu) {
      return (
        <section key="education">
          <Title tone={colors.accent}>School days</Title>
          <div className="flex flex-wrap gap-6">
            {education.map((edu, index) => (
              <article
                key={edu._id}
                className="relative p-6 w-full sm:w-80"
                style={{
                  ...paper,
                  transform: `rotate(${TILTS[(index + 2) % TILTS.length]})`,
                  backgroundImage: `repeating-linear-gradient(to bottom, transparent 0 27px, ${colors.accent}33 27px 28px)`,
                }}
              >
                <span className="absolute left-5 top-0 bottom-0 w-px" style={{ backgroundColor: `${colors.primary}66` }} aria-hidden="true" />
                <div className="pl-4">
                  <h3 className="font-bold leading-7" style={{ fontFamily: heading }}>{edu.degree}</h3>
                  <p className="text-sm leading-7">{edu.institution}</p>
                  <p className="text-xs leading-7 opacity-70">{formatDateRange(edu.startDate, edu.endDate)}</p>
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
          <Title>Things I'm good at</Title>
          <div className="flex flex-wrap gap-5">
            {skills.map((skill, index) => (
              <div
                key={skill._id}
                className="relative w-36 h-36 p-4 flex flex-col justify-between"
                style={{
                  backgroundColor: NOTE_TONES[index % NOTE_TONES.length],
                  color: '#3a2f25',
                  transform: `rotate(${TILTS[index % TILTS.length]})`,
                  boxShadow: '0 12px 18px -12px rgba(60,40,20,.55)',
                }}
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-2 left-1/2 -translate-x-1/2 h-4 w-4 rounded-full"
                  style={{ backgroundColor: colors.primary, boxShadow: 'inset -2px -2px 0 rgba(0,0,0,.2)' }}
                />
                <p className="font-bold leading-snug pt-2" style={{ fontFamily: heading }}>{skill.name}</p>
                <p className="text-xs opacity-70">{skill.proficiencyLevel || skill.category}</p>
              </div>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'projects' && showProjects) {
      return (
        <section key="projects">
          <Title tone={colors.accent}>Stuff I've made</Title>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {projects.map((proj, index) => (
              <article
                key={proj._id}
                className="relative p-3 pb-5 transition hover:rotate-0 hover:scale-[1.02]"
                style={{ ...paper, backgroundColor: '#ffffff', color: '#3a2f25', transform: `rotate(${TILTS[index % TILTS.length]})` }}
              >
                <Tape className="-top-3 left-1/2 -translate-x-1/2 rotate-2" color={NOTE_TONES[index % NOTE_TONES.length]} />
                {proj.thumbnailUrl ? (
                  <img src={proj.thumbnailUrl} alt={proj.title} className="w-full aspect-square object-cover" />
                ) : (
                  <div className="w-full aspect-square" style={{ backgroundColor: `${colors.accent}33` }} />
                )}
                <div className="pt-4 px-1 space-y-2">
                  <h3 className="text-lg font-bold" style={{ fontFamily: heading }}>{proj.title}</h3>
                  <p className="text-sm opacity-80 leading-relaxed">{proj.description}</p>
                  {proj.technologies?.length > 0 && (
                    <p className="text-xs font-semibold" style={{ color: colors.accent }}>#{proj.technologies.join(' #')}</p>
                  )}
                  <div className="flex gap-4 text-sm font-bold pt-1">
                    {proj.liveDemoUrl && (
                      <a href={proj.liveDemoUrl} target="_blank" rel="noreferrer" onClick={() => onProjectClick?.(proj._id)} className="underline decoration-wavy underline-offset-4" style={{ color: colors.primary }}>
                        see it live
                      </a>
                    )}
                    {proj.githubUrl && (
                      <a href={proj.githubUrl} target="_blank" rel="noreferrer" onClick={() => onProjectClick?.(proj._id)} className="underline underline-offset-4 opacity-75">
                        code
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
          <Title>Drop me a note</Title>
          <div className="relative p-6 sm:p-8 max-w-2xl" style={paper}>
            <Tape className="-top-3 left-10 -rotate-6" color={colors.primary} />
            <Tape className="-top-3 right-10 rotate-6" color={colors.primary} />
            {contactSection}
          </div>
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
        backgroundImage: `radial-gradient(${colors.text}14 1px, transparent 1px)`,
        backgroundSize: '18px 18px',
      }}
    >
      {showAbout && (
        <header className="max-w-6xl mx-auto px-6 sm:px-10 pt-16 pb-14 grid grid-cols-1 md:grid-cols-[auto_1fr] gap-12 items-center">
          <div
            className="relative mx-auto p-4 pb-14 bg-white w-64"
            style={{ transform: 'rotate(-4deg)', boxShadow: '0 18px 30px -14px rgba(60,40,20,.55)' }}
          >
            <Tape className="-top-3 left-1/2 -translate-x-1/2 rotate-3" color={colors.accent} />
            {profile?.profilePhotoUrl ? (
              <img src={profile.profilePhotoUrl} alt={profile.fullName} className="w-full aspect-square object-cover" />
            ) : (
              <div
                className="w-full aspect-square flex items-center justify-center text-5xl font-black"
                style={{ backgroundColor: `${colors.primary}33`, color: colors.primary, fontFamily: heading }}
              >
                {getInitials(profile?.fullName)}
              </div>
            )}
            <p className="absolute bottom-4 inset-x-0 text-center text-sm font-bold text-[#3a2f25]" style={{ fontFamily: heading }}>
              hi, it's me!
            </p>
          </div>

          <div className="space-y-5">
            <span
              className="inline-block px-3 py-1 text-xs font-bold uppercase tracking-widest"
              style={{ backgroundColor: colors.accent, color: colors.surface, transform: 'rotate(-2deg)' }}
            >
              {profile?.location || 'Hello there'}
            </span>
            <h1 className="text-5xl sm:text-7xl font-black leading-[1.05]" style={{ fontFamily: heading }}>
              {profile?.fullName || 'Your Name'}
            </h1>
            {profile?.professionalTitle && (
              <p className="text-xl sm:text-2xl font-semibold" style={{ color: colors.primary }}>
                {profile.professionalTitle}
              </p>
            )}
            {profile?.bio && (
              <div className="relative p-5 max-w-xl" style={{ ...paper, transform: 'rotate(1deg)' }}>
                <Tape className="-top-3 right-8 rotate-6" color={colors.primary} />
                <p className="leading-relaxed">{profile.bio}</p>
              </div>
            )}
            {activeSocials.length > 0 && (
              <div className="flex flex-wrap gap-3 pt-2">
                {activeSocials.map((s, index) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.key}
                      href={profile.socialLinks[s.key]}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-bold text-[#3a2f25] transition hover:-translate-y-0.5"
                      style={{ backgroundColor: NOTE_TONES[index % NOTE_TONES.length], transform: `rotate(${TILTS[index % TILTS.length]})` }}
                    >
                      <Icon className="h-4 w-4" /> {s.label}
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </header>
      )}

      <main className="max-w-6xl mx-auto px-6 sm:px-10 pb-20 space-y-20">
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
