import { ExternalLink } from 'lucide-react';
import { GitHubIcon } from '../icons/SocialIcons.jsx';
import { RevealOnScroll, formatDateRange, getInitials } from './layoutUtils.jsx';

export function SynthwaveLayout({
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
  const heading = `${typography?.headingFont || 'DM Sans'}, system-ui, sans-serif`;
  const neon = (color, size = 18) => `0 0 ${size / 3}px ${color}, 0 0 ${size}px ${color}aa, 0 0 ${size * 2}px ${color}55`;
  const panel = {
    backgroundColor: `${colors.surface}cc`,
    border: `1px solid ${colors.accent}55`,
    boxShadow: `0 0 24px ${colors.primary}22, inset 0 0 24px ${colors.accent}0f`,
  };

  const Title = ({ children }) => (
    <h2
      className="text-3xl sm:text-4xl font-black uppercase italic tracking-wider mb-8"
      style={{ fontFamily: heading, color: colors.accent, textShadow: neon(colors.accent, 14) }}
    >
      {children}
    </h2>
  );

  const renderSection = (key) => {
    if (key === 'experience' && showExp) {
      return (
        <section key="experience">
          <Title>Experience</Title>
          <div className="space-y-5">
            {experience.map((exp) => (
              <article key={exp._id} className="rounded-xl p-6" style={panel}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl font-bold">{exp.position}</h3>
                  <span className="text-xs font-mono uppercase tracking-widest" style={{ color: colors.primary }}>
                    {formatDateRange(exp.startDate, exp.endDate, exp.isCurrent)}
                  </span>
                </div>
                <p className="text-sm font-semibold mt-1" style={{ color: colors.accent }}>{exp.company}</p>
                {exp.description && <p className="text-sm opacity-75 mt-3 leading-relaxed">{exp.description}</p>}
              </article>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'education' && showEdu) {
      return (
        <section key="education">
          <Title>Education</Title>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {education.map((edu) => (
              <article key={edu._id} className="rounded-xl p-6" style={panel}>
                <h3 className="text-lg font-bold">{edu.degree}</h3>
                <p className="text-sm mt-1" style={{ color: colors.accent }}>{edu.institution}</p>
                <p className="text-xs font-mono opacity-60 mt-2">{formatDateRange(edu.startDate, edu.endDate)}</p>
              </article>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'skills' && showSkills) {
      return (
        <section key="skills">
          <Title>Skill Tree</Title>
          <div className="flex flex-wrap gap-3">
            {skills.map((skill, index) => {
              const tone = index % 2 === 0 ? colors.primary : colors.accent;
              return (
                <span
                  key={skill._id}
                  className="px-5 py-2.5 rounded-full text-sm font-bold uppercase tracking-wider"
                  style={{ border: `2px solid ${tone}`, color: tone, boxShadow: `0 0 14px ${tone}55`, backgroundColor: `${tone}12` }}
                >
                  {skill.name}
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
          <Title>Projects</Title>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map((proj) => (
              <article key={proj._id} className="rounded-xl overflow-hidden flex flex-col" style={panel}>
                {proj.thumbnailUrl && (
                  <div className="relative aspect-video overflow-hidden">
                    <img src={proj.thumbnailUrl} alt={proj.title} className="h-full w-full object-cover" />
                    <div
                      className="absolute inset-0 mix-blend-color"
                      style={{ background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent})`, opacity: 0.45 }}
                    />
                  </div>
                )}
                <div className="p-5 flex-1 flex flex-col gap-3">
                  <h3 className="text-lg font-bold">{proj.title}</h3>
                  <p className="text-sm opacity-75 flex-1">{proj.description}</p>
                  {proj.technologies?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {proj.technologies.map((tech) => (
                        <span key={tech} className="text-[11px] font-mono px-2 py-0.5 rounded" style={{ backgroundColor: `${colors.accent}1f`, color: colors.accent }}>
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="flex gap-4 text-sm font-semibold pt-1">
                    {proj.liveDemoUrl && (
                      <a href={proj.liveDemoUrl} target="_blank" rel="noreferrer" onClick={() => onProjectClick?.(proj._id)} className="inline-flex items-center gap-1" style={{ color: colors.primary }}>
                        Launch <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                    {proj.githubUrl && (
                      <a href={proj.githubUrl} target="_blank" rel="noreferrer" onClick={() => onProjectClick?.(proj._id)} className="inline-flex items-center gap-1 opacity-80">
                        <GitHubIcon className="h-3.5 w-3.5" /> Code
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
          <Title>Transmit</Title>
          <div className="rounded-xl p-6 sm:p-8" style={panel}>{contactSection}</div>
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
        <header
          className="relative min-h-[720px] flex flex-col items-center justify-center text-center px-6 pb-48 pt-16"
          style={{ background: `linear-gradient(to bottom, ${colors.background} 0%, ${colors.surface} 55%, ${colors.primary}55 100%)` }}
        >
          {/* Sun */}
          <div
            className="absolute left-1/2 -translate-x-1/2 bottom-44 h-80 w-80 rounded-full"
            style={{
              background: `linear-gradient(to bottom, #ffd319 0%, ${colors.primary} 60%, ${colors.accent} 100%)`,
              boxShadow: `0 0 80px ${colors.primary}88`,
              WebkitMaskImage:
                'linear-gradient(to bottom, #000 0 52%, transparent 52% 56%, #000 56% 64%, transparent 64% 69%, #000 69% 76%, transparent 76% 82%, #000 82% 88%, transparent 88% 95%, #000 95%)',
              maskImage:
                'linear-gradient(to bottom, #000 0 52%, transparent 52% 56%, #000 56% 64%, transparent 64% 69%, #000 69% 76%, transparent 76% 82%, #000 82% 88%, transparent 88% 95%, #000 95%)',
            }}
          />
          {/* Grid floor */}
          <div className="absolute inset-x-0 bottom-0 h-48 overflow-hidden" style={{ perspective: '320px' }}>
            <div
              className="absolute inset-x-[-50%] top-0 h-[200%] origin-top"
              style={{
                transform: 'rotateX(62deg)',
                backgroundColor: colors.background,
                backgroundImage: `linear-gradient(${colors.accent} 2px, transparent 2px), linear-gradient(90deg, ${colors.accent} 2px, transparent 2px)`,
                backgroundSize: '56px 56px',
                boxShadow: `0 -10px 40px ${colors.accent}66`,
              }}
            />
            <div className="absolute inset-x-0 top-0 h-1" style={{ backgroundColor: colors.accent, boxShadow: neon(colors.accent, 16) }} />
          </div>

          <div className="relative z-10 space-y-5 max-w-4xl">
            {profile?.profilePhotoUrl ? (
              <img
                src={profile.profilePhotoUrl}
                alt={profile.fullName}
                className="mx-auto h-24 w-24 rounded-full object-cover"
                style={{ border: `3px solid ${colors.accent}`, boxShadow: neon(colors.accent, 16) }}
              />
            ) : (
              <div
                className="mx-auto h-24 w-24 rounded-full flex items-center justify-center text-2xl font-black"
                style={{ border: `3px solid ${colors.accent}`, boxShadow: neon(colors.accent, 16) }}
              >
                {getInitials(profile?.fullName)}
              </div>
            )}
            <h1
              className="text-5xl sm:text-7xl lg:text-8xl font-black uppercase italic tracking-tight leading-none"
              style={{ fontFamily: heading, color: colors.text, textShadow: neon(colors.primary, 24) }}
            >
              {profile?.fullName || 'Your Name'}
            </h1>
            {profile?.professionalTitle && (
              <p className="text-lg sm:text-2xl font-mono uppercase tracking-[.25em]" style={{ color: colors.accent, textShadow: neon(colors.accent, 10) }}>
                {profile.professionalTitle}
              </p>
            )}
            {profile?.bio && <p className="text-sm sm:text-base opacity-80 max-w-2xl mx-auto leading-relaxed">{profile.bio}</p>}
            {activeSocials.length > 0 && (
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                {activeSocials.map((s) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={s.key}
                      href={profile.socialLinks[s.key]}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={s.label}
                      className="h-11 w-11 rounded-full flex items-center justify-center transition hover:scale-110"
                      style={{ border: `2px solid ${colors.primary}`, color: colors.primary, boxShadow: `0 0 12px ${colors.primary}66` }}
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

      <main className="max-w-6xl mx-auto px-5 sm:px-8 py-16 space-y-20">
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
