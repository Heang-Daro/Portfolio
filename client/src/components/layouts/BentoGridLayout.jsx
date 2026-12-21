import { Briefcase, Code2, Globe, GraduationCap, Mail, MapPin, Phone } from 'lucide-react';
import { getInitials, RevealOnScroll } from './layoutUtils.jsx';

export function BentoGridLayout({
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
  const tileStyle = {
    backgroundColor: colors.surface,
    borderColor: `${colors.text}1a`,
  };
  const headingStyle = { fontFamily: `${typography.headingFont}, system-ui, sans-serif` };

  const renderSection = (key) => {
    if (key === 'about' && showAbout) {
      return (
        <div key="about" className="md:col-span-12 grid grid-cols-1 md:grid-cols-12 gap-4">
          <div
            className="md:col-span-8 rounded-3xl border p-6 sm:p-8 flex flex-col justify-between gap-6 relative overflow-hidden animate-fade-in-up"
            style={tileStyle}
          >
            <div
              className="pointer-events-none absolute -top-16 -right-16 h-52 w-52 rounded-full blur-3xl opacity-20"
              style={{ backgroundColor: colors.primary }}
            />
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
              {profile?.profilePhotoUrl ? (
                <img
                  src={profile.profilePhotoUrl}
                  alt={profile.fullName}
                  className="h-20 w-20 rounded-2xl object-cover border shrink-0"
                  style={{ borderColor: colors.primary }}
                />
              ) : (
                <div
                  className="h-20 w-20 rounded-2xl flex items-center justify-center text-2xl font-bold shrink-0"
                  style={{ backgroundColor: `${colors.primary}22`, color: colors.primary }}
                >
                  {getInitials(profile?.fullName)}
                </div>
              )}
              <div className="min-w-0">
                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight" style={headingStyle}>
                  {profile?.fullName || 'Portfolio Owner'}
                </h1>
                {profile?.professionalTitle && (
                  <p className="text-base font-medium mt-1" style={{ color: colors.accent }}>
                    {profile.professionalTitle}
                  </p>
                )}
              </div>
            </div>
            {profile?.bio && <p className="text-sm sm:text-base opacity-85 leading-relaxed">{profile.bio}</p>}
          </div>

          <div className="md:col-span-4 rounded-3xl border p-6 flex flex-col justify-between gap-4" style={tileStyle}>
            <div className="space-y-2.5">
              <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: colors.primary }}>
                Connect
              </span>
              {profile?.location && (
                <p className="text-sm flex items-center gap-2 opacity-85">
                  <MapPin className="h-4 w-4 shrink-0" style={{ color: colors.accent }} />
                  <span>{profile.location}</span>
                </p>
              )}
              {profile?.emailVisible && profile?.publicEmail && (
                <p className="text-sm flex items-center gap-2 opacity-85 truncate">
                  <Mail className="h-4 w-4 shrink-0" style={{ color: colors.accent }} />
                  <span className="truncate">{profile.publicEmail}</span>
                </p>
              )}
              {profile?.phoneVisible && profile?.phone && (
                <p className="text-sm flex items-center gap-2 opacity-85">
                  <Phone className="h-4 w-4 shrink-0" style={{ color: colors.accent }} />
                  <span>{profile.phone}</span>
                </p>
              )}
              {profile?.website && (
                <a
                  href={profile.website}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm flex items-center gap-2 opacity-85 hover:underline"
                >
                  <Globe className="h-4 w-4 shrink-0" style={{ color: colors.accent }} />
                  <span>Website</span>
                </a>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {activeSocials.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.key}
                    href={profile.socialLinks[s.key]}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-medium hover:scale-105 transition-transform"
                    style={{ borderColor: `${colors.primary}44`, backgroundColor: `${colors.primary}14` }}
                  >
                    <Icon className="h-3.5 w-3.5" style={{ color: colors.accent }} />
                    {s.label}
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      );
    }

    if (key === 'skills' && showSkills) {
      return (
        <RevealOnScroll key="skills" disabled={disableReveal} className="md:col-span-4">
          <div className="h-full rounded-3xl border p-6 space-y-4" style={tileStyle}>
            <div className="flex items-center gap-2">
              <Code2 className="h-4 w-4" style={{ color: colors.primary }} />
              <h2 className="font-bold text-base" style={headingStyle}>Skills</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill._id}
                  className="text-xs px-2.5 py-1 rounded-lg border font-medium"
                  style={{ borderColor: `${colors.text}1f`, backgroundColor: colors.background }}
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      );
    }

    if (key === 'projects' && showProjects) {
      return projects.map((proj, idx) => (
        <RevealOnScroll
          key={proj._id}
          disabled={disableReveal}
          className={idx === 0 || proj.isFeatured ? 'md:col-span-8' : 'md:col-span-6'}
        >
          <article
            className="h-full group rounded-3xl border overflow-hidden flex flex-col justify-between"
            style={tileStyle}
          >
            <div>
              {proj.thumbnailUrl && (
                <div className="aspect-video overflow-hidden border-b" style={{ borderColor: `${colors.text}14` }}>
                  <img
                    src={proj.thumbnailUrl}
                    alt={proj.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
              )}
              <div className="p-6 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-bold" style={headingStyle}>{proj.title}</h3>
                  {proj.isFeatured && (
                    <span
                      className="text-[11px] px-2.5 py-0.5 rounded-full font-semibold shrink-0"
                      style={{ backgroundColor: colors.primary, color: '#ffffff' }}
                    >
                      Featured
                    </span>
                  )}
                </div>
                <p className="text-sm opacity-80 leading-relaxed">{proj.description}</p>
                {proj.technologies?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {proj.technologies.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2 py-0.5 rounded-md"
                        style={{ backgroundColor: `${colors.accent}20`, color: colors.accent }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
            {(proj.githubUrl || proj.liveDemoUrl) && (
              <div className="px-6 pb-5 flex items-center gap-4 text-xs font-semibold">
                {proj.githubUrl && (
                  <a href={proj.githubUrl} target="_blank" rel="noreferrer" onClick={() => onProjectClick?.(proj._id)}>
                    Code ↗
                  </a>
                )}
                {proj.liveDemoUrl && (
                  <a
                    href={proj.liveDemoUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => onProjectClick?.(proj._id)}
                    style={{ color: colors.accent }}
                  >
                    Live Demo ↗
                  </a>
                )}
              </div>
            )}
          </article>
        </RevealOnScroll>
      ));
    }

    if (key === 'experience' && showExp) {
      return (
        <RevealOnScroll key="experience" disabled={disableReveal} className="md:col-span-6">
          <div className="h-full rounded-3xl border p-6 space-y-4" style={tileStyle}>
            <div className="flex items-center gap-2">
              <Briefcase className="h-4 w-4" style={{ color: colors.primary }} />
              <h2 className="font-bold text-base" style={headingStyle}>Experience</h2>
            </div>
            <div className="space-y-4">
              {experience.map((exp) => (
                <div key={exp._id} className="border-l-2 pl-3" style={{ borderColor: colors.primary }}>
                  <h3 className="font-semibold text-sm">{exp.position}</h3>
                  <p className="text-xs opacity-75">
                    {exp.company} · {exp.startDate?.slice(0, 4)} — {exp.isCurrent ? 'Present' : exp.endDate?.slice(0, 4)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      );
    }

    if (key === 'education' && showEdu) {
      return (
        <RevealOnScroll key="education" disabled={disableReveal} className="md:col-span-6">
          <div className="h-full rounded-3xl border p-6 space-y-4" style={tileStyle}>
            <div className="flex items-center gap-2">
              <GraduationCap className="h-4 w-4" style={{ color: colors.primary }} />
              <h2 className="font-bold text-base" style={headingStyle}>Education</h2>
            </div>
            <div className="space-y-3">
              {education.map((edu) => (
                <div key={edu._id}>
                  <h3 className="font-semibold text-sm">{edu.degree}</h3>
                  <p className="text-xs opacity-75">{edu.institution}</p>
                </div>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      );
    }

    if (key === 'contact' && showContact) {
      return (
        <RevealOnScroll key="contact" disabled={disableReveal} className="md:col-span-12">
          <div className="rounded-3xl border p-6 sm:p-8" style={tileStyle}>
            {contactSection}
          </div>
        </RevealOnScroll>
      );
    }

    return null;
  };

  return (
    <div
      style={{
        backgroundColor: colors.background,
        color: colors.text,
        fontFamily: `${typography.bodyFont}, system-ui, sans-serif`,
      }}
      className="min-h-full p-4 sm:p-8"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-4 auto-rows-min">
        {sectionOrder.map((k) => renderSection(k))}
      </div>
    </div>
  );
}
