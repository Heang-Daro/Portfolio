import { ArrowUpRight } from 'lucide-react';
import { RevealOnScroll, getContrastText, getInitials, formatMonthYear } from './layoutUtils.jsx';
import { BilingualTitle, KHMER_DISPLAY_FONT, KhmerDivider, Lotus, khmerDateRange } from './khmerMotifs.jsx';

export function LotusPondLayout({
  profile,
  education,
  experience,
  skills,
  certificates,
  projects,
  contactSection,
  onProjectClick,
  disableReveal,
  colors,
  typography,
  sectionOrder = ['about', 'experience', 'education', 'skills', 'certificates', 'projects', 'contact'],
  activeSocials,
  showAbout,
  showExp,
  showEdu,
  showSkills,
  showCerts,
  showProjects,
  showContact,
}) {
  const heading = `${typography?.headingFont || 'Playfair Display'}, Georgia, serif`;
  const lotus = colors.primary;
  const leaf = colors.accent;
  const onLotus = getContrastText(lotus);
  const card = {
    backgroundColor: colors.surface,
    borderRadius: '24px',
    boxShadow: `0 18px 40px -26px ${leaf}`,
    border: `1px solid ${lotus}22`,
  };

  const Title = ({ section }) => (
    <div className="mb-10 space-y-2">
      <BilingualTitle section={section} color={leaf} subColor={lotus} align="center" />
      <KhmerDivider color={lotus} accent={lotus} />
    </div>
  );

  const renderSection = (key) => {
    if (key === 'experience' && showExp) {
      return (
        <section key="experience">
          <Title section="experience" />
          <div className="space-y-5 max-w-3xl mx-auto">
            {experience.map((exp) => (
              <article key={exp._id} className="relative p-6 pl-16" style={card}>
                <Lotus color={lotus} accent={lotus} size={32} className="absolute left-5 top-6" />
                <p className="text-xs font-semibold" style={{ color: lotus }}>{khmerDateRange(exp.startDate, exp.endDate, exp.isCurrent)}</p>
                <h3 className="text-xl mt-1" style={{ fontFamily: heading, color: leaf }}>{exp.position}</h3>
                <p className="text-sm opacity-75">{exp.company}</p>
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
          <Title section="education" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {education.map((edu) => (
              <article key={edu._id} className="p-6 text-center" style={card}>
                <h3 className="text-lg" style={{ fontFamily: heading, color: leaf }}>{edu.degree}</h3>
                <p className="text-sm opacity-80 mt-1">{edu.institution}</p>
                <p className="text-xs mt-2" style={{ color: lotus }}>{khmerDateRange(edu.startDate, edu.endDate)}</p>
              </article>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'skills' && showSkills) {
      return (
        <section key="skills">
          <Title section="skills" />
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {skills.map((skill, index) => (
              <span
                key={skill._id}
                className="px-5 py-2.5 text-sm font-medium"
                style={{
                  borderRadius: '999px 999px 999px 0',
                  backgroundColor: index % 2 ? `${leaf}1f` : `${lotus}1f`,
                  color: index % 2 ? leaf : lotus,
                  border: `1px solid ${index % 2 ? leaf : lotus}55`,
                }}
              >
                {skill.name}
              </span>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'certificates' && showCerts) {
      return (
        <section key="certificates">
          <Title section="certificates" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {certificates.map((cert) => (
              <article key={cert._id} className="p-6 space-y-2" style={card}>
                {cert.imageUrl && <img src={cert.imageUrl} alt={cert.title} className="w-full aspect-[4/3] object-contain bg-white rounded-xl p-2" />}
                <h3 className="font-semibold" style={{ fontFamily: heading, color: leaf }}>{cert.title}</h3>
                <p className="text-sm opacity-75">{cert.issuer}</p>
                <p className="text-xs" style={{ color: lotus }}>{formatMonthYear(cert.issueDate)}</p>
                {cert.credentialUrl && (
                  <a href={cert.credentialUrl} target="_blank" rel="noreferrer" className="inline-block text-xs font-semibold underline" style={{ color: lotus }}>
                    Verify
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'projects' && showProjects) {
      return (
        <section key="projects">
          <Title section="projects" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {projects.map((proj) => (
              <article key={proj._id} className="overflow-hidden flex flex-col group" style={card}>
                {proj.thumbnailUrl && (
                  <div className="overflow-hidden">
                    <img src={proj.thumbnailUrl} alt={proj.title} className="w-full aspect-[16/10] object-cover transition duration-700 group-hover:scale-105" />
                  </div>
                )}
                <div className="p-6 flex-1 flex flex-col gap-2">
                  <h3 className="text-xl" style={{ fontFamily: heading, color: leaf }}>{proj.title}</h3>
                  <p className="text-sm leading-relaxed opacity-80 flex-1">{proj.description}</p>
                  {proj.technologies?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {proj.technologies.map((tech) => (
                        <span key={tech} className="text-[11px] px-2.5 py-0.5 rounded-full" style={{ backgroundColor: `${leaf}1a`, color: leaf }}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                  {(proj.liveDemoUrl || proj.githubUrl) && (
                    <div className="flex gap-3 pt-2">
                      {proj.liveDemoUrl && (
                        <a
                          href={proj.liveDemoUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={() => onProjectClick?.(proj._id)}
                          className="inline-flex items-center gap-1 px-4 py-2 rounded-full text-sm font-medium"
                          style={{ backgroundColor: lotus, color: onLotus }}
                        >
                          View <ArrowUpRight className="h-4 w-4" />
                        </a>
                      )}
                      {proj.githubUrl && (
                        <a
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={() => onProjectClick?.(proj._id)}
                          className="px-4 py-2 rounded-full text-sm font-medium"
                          style={{ border: `1px solid ${leaf}66`, color: leaf }}
                        >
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
          <Title section="contact" />
          <div className="max-w-2xl mx-auto p-6 sm:p-8" style={card}>{contactSection}</div>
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
        fontFamily: `${typography?.bodyFont || 'Kantumruy Pro'}, 'Kantumruy Pro', system-ui, sans-serif`,
      }}
    >
      {showAbout && (
        <header
          className="relative px-6 pt-16 pb-28 text-center overflow-hidden"
          style={{ background: `radial-gradient(ellipse at top, ${lotus}33, transparent 60%), linear-gradient(to bottom, ${colors.background}, ${leaf}22)` }}
        >
          {/* Water ripples */}
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-32">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="absolute left-1/2 -translate-x-1/2 rounded-[50%] border"
                style={{
                  bottom: `${-40 + i * 6}px`,
                  width: `${60 + i * 20}%`,
                  height: `${70 + i * 30}px`,
                  borderColor: `${leaf}${['55', '3a', '22'][i]}`,
                }}
              />
            ))}
          </div>
          {/* Lily pads & flowers */}
          <Lotus color={lotus} accent={lotus} size={90} className="absolute left-[6%] bottom-10 opacity-80" />
          <Lotus color={lotus} accent={lotus} size={60} className="absolute right-[8%] bottom-16 opacity-70" />
          <span aria-hidden="true" className="absolute left-[16%] bottom-6 h-8 w-20 rounded-[50%]" style={{ backgroundColor: `${leaf}66` }} />
          <span aria-hidden="true" className="absolute right-[18%] bottom-8 h-6 w-16 rounded-[50%]" style={{ backgroundColor: `${leaf}55` }} />

          <div className="relative max-w-3xl mx-auto space-y-5">
            <p className="text-lg" style={{ fontFamily: KHMER_DISPLAY_FONT, color: lotus }}>សួស្តី</p>
            <div className="relative mx-auto h-36 w-36">
              <Lotus color={lotus} accent={lotus} size={80} className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-90" />
              {profile?.profilePhotoUrl ? (
                <img
                  src={profile.profilePhotoUrl}
                  alt={profile.fullName}
                  className="relative h-36 w-36 rounded-full object-cover"
                  style={{ border: `4px solid ${colors.surface}`, boxShadow: `0 0 0 3px ${lotus}88` }}
                />
              ) : (
                <div
                  className="relative h-36 w-36 rounded-full flex items-center justify-center text-4xl"
                  style={{ backgroundColor: leaf, color: getContrastText(leaf), fontFamily: heading, boxShadow: `0 0 0 3px ${lotus}88` }}
                >
                  {getInitials(profile?.fullName)}
                </div>
              )}
            </div>
            <h1 className="text-5xl sm:text-7xl leading-tight" style={{ fontFamily: heading, color: leaf }}>
              {profile?.fullName || 'Your Name'}
            </h1>
            {profile?.professionalTitle && <p className="text-lg font-medium" style={{ color: lotus }}>{profile.professionalTitle}</p>}
            {profile?.bio && <p className="text-base leading-relaxed opacity-80 max-w-2xl mx-auto">{profile.bio}</p>}
            {activeSocials.length > 0 && (
              <div className="flex flex-wrap justify-center gap-3 pt-1">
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
                      style={{ backgroundColor: colors.surface, color: lotus, boxShadow: `0 8px 18px -10px ${lotus}` }}
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </header>
      )}

      <main className="px-5 sm:px-8 pb-20 pt-8 space-y-20">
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
