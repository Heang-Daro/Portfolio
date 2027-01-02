import { ArrowUpRight, Leaf } from 'lucide-react';
import { RevealOnScroll, formatDateRange, getContrastText, getInitials } from './layoutUtils.jsx';

const BLOBS = [
  '63% 37% 54% 46% / 55% 48% 52% 45%',
  '40% 60% 60% 40% / 60% 30% 70% 40%',
  '55% 45% 35% 65% / 45% 60% 40% 55%',
];

export function BotanicalLayout({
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
  const heading = `${typography?.headingFont || 'Playfair Display'}, Georgia, serif`;
  const onPrimary = getContrastText(colors.primary);
  const card = {
    backgroundColor: colors.surface,
    borderRadius: '28px',
    boxShadow: `0 18px 40px -24px ${colors.primary}88`,
  };

  const Title = ({ children }) => (
    <div className="flex items-center gap-3 mb-8">
      <span className="h-10 w-10 rounded-full flex items-center justify-center" style={{ backgroundColor: `${colors.accent}33`, color: colors.primary }}>
        <Leaf className="h-5 w-5" />
      </span>
      <h2 className="text-3xl sm:text-4xl" style={{ fontFamily: heading, color: colors.primary }}>{children}</h2>
    </div>
  );

  const renderSection = (key) => {
    if (key === 'experience' && showExp) {
      return (
        <section key="experience">
          <Title>Growth Rings</Title>
          <div className="relative pl-8 space-y-6">
            <span className="absolute left-3 top-2 bottom-2 w-0.5 rounded-full" style={{ backgroundColor: `${colors.accent}88` }} aria-hidden="true" />
            {experience.map((exp) => (
              <article key={exp._id} className="relative p-6" style={card}>
                <span
                  aria-hidden="true"
                  className="absolute -left-[26px] top-7 h-4 w-4 rounded-full"
                  style={{ backgroundColor: colors.primary, boxShadow: `0 0 0 5px ${colors.background}` }}
                />
                <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: colors.accent }}>
                  {formatDateRange(exp.startDate, exp.endDate, exp.isCurrent)}
                </p>
                <h3 className="text-xl mt-1" style={{ fontFamily: heading }}>{exp.position}</h3>
                <p className="text-sm opacity-75">{exp.company}</p>
                {exp.description && <p className="text-sm leading-relaxed opacity-80 mt-3">{exp.description}</p>}
              </article>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'education' && showEdu) {
      return (
        <section key="education">
          <Title>Roots</Title>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {education.map((edu) => (
              <article key={edu._id} className="p-6" style={card}>
                <h3 className="text-xl" style={{ fontFamily: heading }}>{edu.degree}</h3>
                <p className="text-sm opacity-80 mt-1">{edu.institution}</p>
                <p className="text-xs mt-2" style={{ color: colors.accent }}>{formatDateRange(edu.startDate, edu.endDate)}</p>
              </article>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'skills' && showSkills) {
      return (
        <section key="skills">
          <Title>What I Cultivate</Title>
          <div className="flex flex-wrap gap-3">
            {skills.map((skill, index) => (
              <span
                key={skill._id}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium"
                style={{
                  backgroundColor: index % 3 === 0 ? colors.primary : colors.surface,
                  color: index % 3 === 0 ? onPrimary : colors.text,
                  borderRadius: '999px 999px 999px 8px',
                  boxShadow: `0 8px 20px -14px ${colors.primary}`,
                }}
              >
                <Leaf className="h-3.5 w-3.5" style={{ color: index % 3 === 0 ? onPrimary : colors.accent }} />
                {skill.name}
              </span>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'projects' && showProjects) {
      return (
        <section key="projects">
          <Title>In Bloom</Title>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map((proj, index) => (
              <article key={proj._id} className="overflow-hidden flex flex-col group" style={card}>
                <div className="p-3">
                  <div className="overflow-hidden aspect-[4/3]" style={{ borderRadius: BLOBS[index % BLOBS.length], backgroundColor: `${colors.accent}33` }}>
                    {proj.thumbnailUrl && (
                      <img src={proj.thumbnailUrl} alt={proj.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                    )}
                  </div>
                </div>
                <div className="px-6 pb-6 flex-1 flex flex-col gap-2">
                  <h3 className="text-xl" style={{ fontFamily: heading }}>{proj.title}</h3>
                  <p className="text-sm opacity-80 flex-1">{proj.description}</p>
                  {proj.technologies?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {proj.technologies.map((tech) => (
                        <span key={tech} className="text-[11px] px-2.5 py-0.5 rounded-full" style={{ backgroundColor: `${colors.accent}26`, color: colors.primary }}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                  {(proj.liveDemoUrl || proj.githubUrl) && (
                    <a
                      href={proj.liveDemoUrl || proj.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => onProjectClick?.(proj._id)}
                      className="mt-3 inline-flex items-center gap-1 self-start px-4 py-2 rounded-full text-sm font-medium"
                      style={{ backgroundColor: colors.primary, color: onPrimary }}
                    >
                      Explore <ArrowUpRight className="h-4 w-4" />
                    </a>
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
          <Title>Let's Grow Together</Title>
          <div className="p-6 sm:p-8 max-w-2xl" style={card}>{contactSection}</div>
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
        <header className="relative px-6 sm:px-10 pt-16 pb-20">
          <div aria-hidden="true" className="absolute -top-24 -right-24 h-96 w-96 opacity-40" style={{ backgroundColor: colors.accent, borderRadius: BLOBS[0] }} />
          <div aria-hidden="true" className="absolute bottom-0 -left-32 h-72 w-72 opacity-25" style={{ backgroundColor: colors.primary, borderRadius: BLOBS[1] }} />
          <div className="relative max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-12 items-center">
            <div className="space-y-6">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm" style={{ backgroundColor: colors.surface, color: colors.primary }}>
                <Leaf className="h-4 w-4" /> {profile?.location || 'Rooted in craft'}
              </span>
              <h1 className="text-5xl sm:text-7xl leading-[1.05]" style={{ fontFamily: heading, color: colors.primary }}>
                {profile?.fullName || 'Your Name'}
              </h1>
              {profile?.professionalTitle && <p className="text-xl italic" style={{ fontFamily: heading, color: colors.accent }}>{profile.professionalTitle}</p>}
              {profile?.bio && <p className="text-lg leading-relaxed opacity-80 max-w-xl">{profile.bio}</p>}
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
                        className="h-11 w-11 rounded-full flex items-center justify-center transition hover:-translate-y-0.5"
                        style={{ backgroundColor: colors.surface, color: colors.primary, boxShadow: `0 8px 18px -12px ${colors.primary}` }}
                      >
                        <Icon className="h-5 w-5" />
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
            <div className="relative mx-auto w-72 h-80 sm:w-80 sm:h-96">
              <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4" style={{ backgroundColor: colors.accent, borderRadius: BLOBS[2], opacity: 0.55 }} />
              {profile?.profilePhotoUrl ? (
                <img src={profile.profilePhotoUrl} alt={profile.fullName} className="relative h-full w-full object-cover" style={{ borderRadius: BLOBS[0] }} />
              ) : (
                <div
                  className="relative h-full w-full flex items-center justify-center text-6xl"
                  style={{ borderRadius: BLOBS[0], backgroundColor: colors.primary, color: onPrimary, fontFamily: heading }}
                >
                  {getInitials(profile?.fullName)}
                </div>
              )}
            </div>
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
