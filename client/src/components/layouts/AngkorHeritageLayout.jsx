import { ExternalLink } from 'lucide-react';
import { RevealOnScroll, getContrastText, getInitials, formatMonthYear } from './layoutUtils.jsx';
import {
  BilingualTitle,
  KHMER_DISPLAY_FONT,
  KbachBand,
  KhmerDivider,
  TempleSilhouette,
  khmerDateRange,
  toKhmerNumber,
} from './khmerMotifs.jsx';

export function AngkorHeritageLayout({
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
  const gold = colors.accent;
  const laterite = colors.primary;
  const onLaterite = getContrastText(laterite);
  const stone = {
    backgroundColor: colors.surface,
    border: `1px solid ${gold}66`,
    boxShadow: `0 14px 30px -22px ${laterite}`,
  };

  const Title = ({ section }) => (
    <div className="mb-10 space-y-3">
      <BilingualTitle section={section} color={laterite} subColor={gold} align="center" />
      <KhmerDivider color={gold} accent={laterite} />
    </div>
  );

  const renderSection = (key) => {
    if (key === 'experience' && showExp) {
      return (
        <section key="experience">
          <Title section="experience" />
          <div className="relative max-w-4xl mx-auto">
            <span className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 hidden md:block" style={{ backgroundColor: `${gold}88` }} aria-hidden="true" />
            <div className="space-y-8">
              {experience.map((exp, index) => (
                <article
                  key={exp._id}
                  className={`relative md:w-[calc(50%-2rem)] p-6 ${index % 2 ? 'md:ml-auto' : ''}`}
                  style={stone}
                >
                  <span
                    aria-hidden="true"
                    className={`hidden md:block absolute top-7 h-4 w-4 rotate-45 ${index % 2 ? '-left-[2.55rem]' : '-right-[2.55rem]'}`}
                    style={{ backgroundColor: gold, outline: `4px solid ${colors.background}` }}
                  />
                  <p className="text-xs uppercase tracking-[.2em]" style={{ color: gold }}>
                    {khmerDateRange(exp.startDate, exp.endDate, exp.isCurrent)}
                  </p>
                  <h3 className="text-xl font-bold mt-1" style={{ fontFamily: heading, color: laterite }}>{exp.position}</h3>
                  <p className="text-sm font-medium opacity-80">{exp.company}</p>
                  {exp.description && <p className="text-sm leading-relaxed opacity-80 mt-3">{exp.description}</p>}
                </article>
              ))}
            </div>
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
              <article key={edu._id} className="p-6 text-center" style={stone}>
                <h3 className="text-lg font-bold" style={{ fontFamily: heading, color: laterite }}>{edu.degree}</h3>
                {edu.fieldOfStudy && <p className="text-sm italic opacity-75">{edu.fieldOfStudy}</p>}
                <p className="text-sm mt-2">{edu.institution}</p>
                <p className="text-xs mt-2" style={{ color: gold }}>{khmerDateRange(edu.startDate, edu.endDate)}</p>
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
            {skills.map((skill) => (
              <span
                key={skill._id}
                className="px-5 py-2.5 text-sm font-semibold"
                style={{
                  backgroundColor: colors.surface,
                  color: laterite,
                  border: `1.5px solid ${gold}`,
                  borderRadius: '999px 999px 6px 6px',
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
              <article key={cert._id} className="p-6 text-center space-y-2" style={{ ...stone, borderTop: `4px solid ${gold}` }}>
                {cert.imageUrl && <img src={cert.imageUrl} alt={cert.title} className="w-full aspect-[4/3] object-contain bg-white p-2 mb-2" />}
                <h3 className="font-bold" style={{ fontFamily: heading, color: laterite }}>{cert.title}</h3>
                <p className="text-sm opacity-80">{cert.issuer}</p>
                <p className="text-xs" style={{ color: gold }}>{formatMonthYear(cert.issueDate)}</p>
                {cert.credentialUrl && (
                  <a href={cert.credentialUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold" style={{ color: laterite }}>
                    Verify <ExternalLink className="h-3 w-3" />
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
            {projects.map((proj, index) => (
              <article key={proj._id} className="flex flex-col" style={stone}>
                {proj.thumbnailUrl && (
                  <div className="p-2.5 pb-0">
                    <div className="overflow-hidden" style={{ borderRadius: '160px 160px 0 0' }}>
                      <img src={proj.thumbnailUrl} alt={proj.title} className="w-full aspect-[16/10] object-cover" style={{ filter: 'sepia(.25)' }} />
                    </div>
                  </div>
                )}
                <div className="p-6 flex-1 flex flex-col gap-2">
                  <p className="text-sm" style={{ fontFamily: KHMER_DISPLAY_FONT, color: gold }}>{toKhmerNumber(index + 1)}</p>
                  <h3 className="text-xl font-bold" style={{ fontFamily: heading, color: laterite }}>{proj.title}</h3>
                  <p className="text-sm leading-relaxed opacity-80 flex-1">{proj.description}</p>
                  {proj.technologies?.length > 0 && <p className="text-xs uppercase tracking-widest opacity-60">{proj.technologies.join(' · ')}</p>}
                  <div className="flex gap-3 pt-2">
                    {proj.liveDemoUrl && (
                      <a
                        href={proj.liveDemoUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => onProjectClick?.(proj._id)}
                        className="px-4 py-2 text-xs font-semibold uppercase tracking-widest"
                        style={{ backgroundColor: laterite, color: onLaterite }}
                      >
                        View Project
                      </a>
                    )}
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => onProjectClick?.(proj._id)}
                        className="px-4 py-2 text-xs font-semibold uppercase tracking-widest"
                        style={{ border: `1px solid ${gold}`, color: laterite }}
                      >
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

    if (key === 'contact' && showContact) {
      return (
        <section key="contact">
          <Title section="contact" />
          <div className="max-w-2xl mx-auto p-6 sm:p-8" style={stone}>{contactSection}</div>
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
          className="relative text-center px-6 pt-14"
          style={{ background: `linear-gradient(to bottom, ${colors.surface} 0%, ${gold}44 60%, ${laterite}55 100%)` }}
        >
          <KbachBand color={gold} height={22} className="absolute top-0 inset-x-0 opacity-80" flip />
          <div className="relative max-w-3xl mx-auto space-y-5 pb-10 pt-6">
            <p className="text-lg" style={{ fontFamily: KHMER_DISPLAY_FONT, color: laterite }}>សូមស្វាគមន៍</p>
            {profile?.profilePhotoUrl ? (
              <div className="mx-auto h-32 w-32 rounded-full p-1.5" style={{ background: `conic-gradient(${gold}, ${laterite}, ${gold})` }}>
                <img src={profile.profilePhotoUrl} alt={profile.fullName} className="h-full w-full rounded-full object-cover" style={{ border: `3px solid ${colors.surface}` }} />
              </div>
            ) : (
              <div
                className="mx-auto h-32 w-32 rounded-full flex items-center justify-center text-4xl font-bold"
                style={{ backgroundColor: laterite, color: onLaterite, border: `4px solid ${gold}`, fontFamily: heading }}
              >
                {getInitials(profile?.fullName)}
              </div>
            )}
            <h1 className="text-5xl sm:text-7xl font-bold leading-tight" style={{ fontFamily: heading, color: laterite }}>
              {profile?.fullName || 'Your Name'}
            </h1>
            <KhmerDivider color={gold} accent={laterite} />
            {profile?.professionalTitle && <p className="text-base sm:text-lg uppercase tracking-[.25em] font-medium">{profile.professionalTitle}</p>}
            {profile?.bio && <p className="text-base leading-relaxed opacity-85 max-w-2xl mx-auto">{profile.bio}</p>}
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
                      style={{ backgroundColor: laterite, color: onLaterite, border: `2px solid ${gold}` }}
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  );
                })}
              </div>
            )}
          </div>
          <TempleSilhouette color={laterite} className="relative block w-full max-w-4xl mx-auto h-40 sm:h-48" opacity={0.9} />
          <div style={{ backgroundColor: laterite }}>
            <KbachBand color={gold} height={20} />
          </div>
        </header>
      )}

      <main className="px-5 sm:px-8 py-16 space-y-20">
        {sectionOrder.map((key) => {
          const content = renderSection(key);
          return content ? (
            <RevealOnScroll key={key} disabled={disableReveal}>
              {content}
            </RevealOnScroll>
          ) : null;
        })}
      </main>

      <footer style={{ backgroundColor: laterite, color: onLaterite }}>
        <KbachBand color={gold} height={18} flip />
        <p className="text-center text-xs tracking-[.2em] uppercase py-5 opacity-85">
          {profile?.fullName} · {profile?.location || 'Kingdom of Cambodia'}
        </p>
      </footer>
    </div>
  );
}
