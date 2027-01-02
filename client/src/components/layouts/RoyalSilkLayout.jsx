import { ArrowUpRight } from 'lucide-react';
import { RevealOnScroll, getContrastText, getInitials, formatMonthYear } from './layoutUtils.jsx';
import { BilingualTitle, KHMER_DISPLAY_FONT, KbachBand, Lotus, khmerDateRange, toKhmerNumber } from './khmerMotifs.jsx';

export function RoyalSilkLayout({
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
  const silk = colors.primary;
  const onGold = getContrastText(gold);

  // Woven silk texture (diagonal twill + fine diamond grid).
  const weave = {
    backgroundColor: colors.background,
    backgroundImage: `repeating-linear-gradient(45deg, ${gold}0d 0 2px, transparent 2px 9px), repeating-linear-gradient(-45deg, ${silk}22 0 2px, transparent 2px 9px)`,
  };
  const frame = {
    backgroundColor: `${colors.surface}f2`,
    border: `1px solid ${gold}88`,
    boxShadow: `inset 0 0 0 4px ${colors.surface}, inset 0 0 0 5px ${gold}55`,
  };

  const Title = ({ section }) => (
    <div className="flex items-center gap-4 mb-8">
      <Lotus color={gold} accent={silk} size={40} />
      <BilingualTitle section={section} color={gold} subColor={colors.text} />
      <span className="flex-1 h-px" style={{ background: `linear-gradient(90deg, ${gold}, transparent)` }} aria-hidden="true" />
    </div>
  );

  const renderSection = (key) => {
    if (key === 'experience' && showExp) {
      return (
        <section key="experience">
          <Title section="experience" />
          <div className="space-y-5">
            {experience.map((exp) => (
              <article key={exp._id} className="p-6 grid grid-cols-1 sm:grid-cols-[200px_1fr] gap-3" style={frame}>
                <p className="text-xs uppercase tracking-[.2em] pt-1" style={{ color: gold }}>
                  {khmerDateRange(exp.startDate, exp.endDate, exp.isCurrent)}
                </p>
                <div>
                  <h3 className="text-xl" style={{ fontFamily: heading }}>{exp.position}</h3>
                  <p className="text-sm" style={{ color: gold }}>{exp.company}</p>
                  {exp.description && <p className="text-sm leading-relaxed opacity-80 mt-2">{exp.description}</p>}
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
          <Title section="education" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {education.map((edu) => (
              <article key={edu._id} className="p-6" style={frame}>
                <h3 className="text-lg" style={{ fontFamily: heading }}>{edu.degree}</h3>
                <p className="text-sm opacity-80 mt-1">{edu.institution}</p>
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
          <div className="flex flex-wrap gap-3">
            {skills.map((skill, index) => (
              <span
                key={skill._id}
                className="px-5 py-2.5 text-sm font-semibold"
                style={
                  index % 3 === 0
                    ? { backgroundColor: gold, color: onGold }
                    : { border: `1px solid ${gold}`, color: colors.text, backgroundColor: `${silk}55` }
                }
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {certificates.map((cert) => (
              <article key={cert._id} className="p-6 space-y-2 text-center" style={frame}>
                {cert.imageUrl && <img src={cert.imageUrl} alt={cert.title} className="w-full aspect-[4/3] object-contain bg-white p-2" />}
                <Lotus color={gold} accent={silk} size={28} className="mx-auto" />
                <h3 className="font-semibold" style={{ fontFamily: heading }}>{cert.title}</h3>
                <p className="text-sm opacity-75">{cert.issuer}</p>
                <p className="text-xs" style={{ color: gold }}>{formatMonthYear(cert.issueDate)}</p>
                {cert.credentialUrl && (
                  <a href={cert.credentialUrl} target="_blank" rel="noreferrer" className="inline-block text-xs underline" style={{ color: gold }}>
                    Verify credential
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((proj, index) => (
              <article key={proj._id} className="group flex flex-col" style={frame}>
                {proj.thumbnailUrl && (
                  <div className="relative overflow-hidden m-3 mb-0">
                    <img src={proj.thumbnailUrl} alt={proj.title} className="w-full aspect-video object-cover transition duration-700 group-hover:scale-105" />
                    <span
                      className="absolute top-0 left-0 px-3 py-1.5 text-sm"
                      style={{ backgroundColor: gold, color: onGold, fontFamily: KHMER_DISPLAY_FONT }}
                    >
                      {toKhmerNumber(String(index + 1).padStart(2, '0'))}
                    </span>
                  </div>
                )}
                <div className="p-6 flex-1 flex flex-col gap-2">
                  <h3 className="text-xl" style={{ fontFamily: heading }}>{proj.title}</h3>
                  <p className="text-sm opacity-80 leading-relaxed flex-1">{proj.description}</p>
                  {proj.technologies?.length > 0 && <p className="text-xs tracking-widest uppercase" style={{ color: gold }}>{proj.technologies.join(' · ')}</p>}
                  {(proj.liveDemoUrl || proj.githubUrl) && (
                    <div className="flex gap-4 text-sm pt-2">
                      {proj.liveDemoUrl && (
                        <a href={proj.liveDemoUrl} target="_blank" rel="noreferrer" onClick={() => onProjectClick?.(proj._id)} className="inline-flex items-center gap-1 font-semibold" style={{ color: gold }}>
                          View <ArrowUpRight className="h-4 w-4" />
                        </a>
                      )}
                      {proj.githubUrl && (
                        <a href={proj.githubUrl} target="_blank" rel="noreferrer" onClick={() => onProjectClick?.(proj._id)} className="opacity-75 hover:opacity-100">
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
          <div className="max-w-2xl p-6 sm:p-8" style={frame}>{contactSection}</div>
        </section>
      );
    }

    return null;
  };

  return (
    <div
      className="min-h-full overflow-hidden"
      style={{
        ...weave,
        color: colors.text,
        fontFamily: `${typography?.bodyFont || 'Kantumruy Pro'}, 'Kantumruy Pro', system-ui, sans-serif`,
      }}
    >
      <KbachBand color={gold} height={24} flip />
      {showAbout && (
        <header className="max-w-6xl mx-auto px-6 sm:px-10 py-14 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-10 items-center">
          <div className="space-y-6">
            <p className="text-xl" style={{ fontFamily: KHMER_DISPLAY_FONT, color: gold }}>ជម្រាបសួរ</p>
            <h1 className="text-5xl sm:text-7xl leading-[1.05]" style={{ fontFamily: heading }}>
              {profile?.fullName || 'Your Name'}
            </h1>
            {profile?.professionalTitle && (
              <p className="inline-block px-4 py-1.5 text-sm uppercase tracking-[.25em]" style={{ backgroundColor: gold, color: onGold }}>
                {profile.professionalTitle}
              </p>
            )}
            {profile?.bio && <p className="text-base leading-relaxed opacity-85 max-w-xl">{profile.bio}</p>}
            {activeSocials.length > 0 && (
              <div className="flex flex-wrap gap-3">
                {activeSocials.map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.key}
                      href={profile.socialLinks[s.key]}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-3 py-2 text-xs uppercase tracking-widest transition hover:opacity-80"
                      style={{ border: `1px solid ${gold}`, color: gold }}
                    >
                      <Icon className="h-4 w-4" /> {s.label}
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          <div className="relative mx-auto">
            <div className="p-3" style={{ border: `2px solid ${gold}`, backgroundColor: `${silk}66` }}>
              <div className="p-1.5" style={{ border: `1px solid ${gold}88` }}>
                {profile?.profilePhotoUrl ? (
                  <img src={profile.profilePhotoUrl} alt={profile.fullName} className="h-72 w-60 object-cover" />
                ) : (
                  <div className="h-72 w-60 flex items-center justify-center text-6xl" style={{ backgroundColor: silk, fontFamily: heading, color: gold }}>
                    {getInitials(profile?.fullName)}
                  </div>
                )}
              </div>
            </div>
            <Lotus color={gold} accent={silk} size={64} className="absolute -bottom-7 left-1/2 -translate-x-1/2" />
          </div>
        </header>
      )}

      <main className="max-w-6xl mx-auto px-6 sm:px-10 pb-20 pt-6 space-y-20">
        {sectionOrder.map((key) => {
          const content = renderSection(key);
          return content ? (
            <RevealOnScroll key={key} disabled={disableReveal}>
              {content}
            </RevealOnScroll>
          ) : null;
        })}
      </main>
      <KbachBand color={gold} height={24} />
    </div>
  );
}
