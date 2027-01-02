import { ArrowUpRight } from 'lucide-react';
import { RevealOnScroll, formatDateRange } from './layoutUtils.jsx';

const SECTION_TITLES = {
  experience: 'Experience',
  education: 'Education',
  skills: 'Capabilities',
  projects: 'Selected Work',
  contact: 'Contact',
};

export function SwissGridLayout({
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
  const heading = `${typography?.headingFont || 'Inter'}, Helvetica, Arial, sans-serif`;
  const rule = `${colors.text}26`;
  const visible = {
    experience: showExp,
    education: showEdu,
    skills: showSkills,
    projects: showProjects,
    contact: showContact,
  };
  const sections = sectionOrder.filter((key) => key !== 'about' && visible[key]);

  const renderBody = (key) => {
    if (key === 'experience') {
      return (
        <div className="divide-y" style={{ borderColor: rule }}>
          {experience.map((exp) => (
            <div key={exp._id} className="grid grid-cols-1 sm:grid-cols-12 gap-2 py-5 border-t" style={{ borderColor: rule }}>
              <p className="sm:col-span-3 text-xs uppercase tracking-widest opacity-60">
                {formatDateRange(exp.startDate, exp.endDate, exp.isCurrent)}
              </p>
              <div className="sm:col-span-9 space-y-1">
                <h3 className="text-xl font-bold tracking-tight" style={{ fontFamily: heading }}>
                  {exp.position}
                  <span style={{ color: colors.primary }}> / </span>
                  {exp.company}
                </h3>
                {exp.description && <p className="text-sm opacity-75 max-w-2xl leading-relaxed">{exp.description}</p>}
              </div>
            </div>
          ))}
        </div>
      );
    }

    if (key === 'education') {
      return (
        <div>
          {education.map((edu) => (
            <div key={edu._id} className="grid grid-cols-1 sm:grid-cols-12 gap-2 py-5 border-t" style={{ borderColor: rule }}>
              <p className="sm:col-span-3 text-xs uppercase tracking-widest opacity-60">
                {formatDateRange(edu.startDate, edu.endDate)}
              </p>
              <div className="sm:col-span-9">
                <h3 className="text-xl font-bold tracking-tight" style={{ fontFamily: heading }}>{edu.degree}</h3>
                <p className="text-sm opacity-75">
                  {edu.institution}
                  {edu.fieldOfStudy ? ` — ${edu.fieldOfStudy}` : ''}
                </p>
              </div>
            </div>
          ))}
        </div>
      );
    }

    if (key === 'skills') {
      return (
        <div className="grid grid-cols-2 md:grid-cols-4 border-t border-l" style={{ borderColor: rule }}>
          {skills.map((skill) => (
            <div key={skill._id} className="p-4 border-r border-b space-y-2" style={{ borderColor: rule }}>
              <p className="text-[10px] uppercase tracking-widest opacity-50">{skill.category || 'Skill'}</p>
              <p className="font-bold leading-tight" style={{ fontFamily: heading }}>{skill.name}</p>
              {skill.proficiencyLevel && (
                <p className="text-xs font-medium" style={{ color: colors.primary }}>{skill.proficiencyLevel}</p>
              )}
            </div>
          ))}
        </div>
      );
    }

    if (key === 'projects') {
      return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
          {projects.map((proj, index) => (
            <article key={proj._id} className="group space-y-3">
              {proj.thumbnailUrl && (
                <div className="overflow-hidden aspect-[16/10]" style={{ backgroundColor: colors.surface }}>
                  <img
                    src={proj.thumbnailUrl}
                    alt={proj.title}
                    className="h-full w-full object-cover grayscale group-hover:grayscale-0 transition duration-500"
                  />
                </div>
              )}
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-bold" style={{ color: colors.primary }}>
                    {String(index + 1).padStart(2, '0')}
                  </p>
                  <h3 className="text-2xl font-black tracking-tight" style={{ fontFamily: heading }}>{proj.title}</h3>
                  <p className="text-sm opacity-75 leading-relaxed">{proj.description}</p>
                  {proj.technologies?.length > 0 && (
                    <p className="text-xs uppercase tracking-widest opacity-55 pt-1">{proj.technologies.join(' · ')}</p>
                  )}
                </div>
                {(proj.liveDemoUrl || proj.githubUrl) && (
                  <a
                    href={proj.liveDemoUrl || proj.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => onProjectClick?.(proj._id)}
                    className="shrink-0 h-10 w-10 flex items-center justify-center rounded-full"
                    style={{ backgroundColor: colors.primary, color: colors.background }}
                    aria-label={`Open ${proj.title}`}
                  >
                    <ArrowUpRight className="h-5 w-5" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      );
    }

    if (key === 'contact') return <div className="max-w-2xl">{contactSection}</div>;
    return null;
  };

  return (
    <div
      className="min-h-full"
      style={{
        backgroundColor: colors.background,
        color: colors.text,
        fontFamily: `${typography?.bodyFont || 'Inter'}, Helvetica, Arial, sans-serif`,
      }}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-10">
        <nav className="flex items-center justify-between py-6 text-xs uppercase tracking-[.2em] border-b" style={{ borderColor: rule }}>
          <span className="font-bold">{profile?.username ? `@${profile.username}` : 'Portfolio'}</span>
          <span className="opacity-60">{profile?.location || 'Index'}</span>
        </nav>

        {showAbout && (
          <header className="grid grid-cols-1 md:grid-cols-12 gap-8 py-14 sm:py-20 border-b" style={{ borderColor: rule }}>
            <div className="md:col-span-9">
              <h1
                className="font-black uppercase leading-[.85] tracking-tighter text-6xl sm:text-8xl lg:text-[9.5rem] break-words"
                style={{ fontFamily: heading }}
              >
                {profile?.fullName || 'Your Name'}
                <span style={{ color: colors.primary }}>.</span>
              </h1>
            </div>
            <div className="md:col-span-3 flex flex-col justify-end gap-5">
              {profile?.profilePhotoUrl && (
                <img
                  src={profile.profilePhotoUrl}
                  alt={profile.fullName}
                  className="w-28 h-28 object-cover grayscale"
                />
              )}
              <div className="h-2 w-16" style={{ backgroundColor: colors.primary }} />
              {profile?.professionalTitle && (
                <p className="text-lg font-bold leading-snug" style={{ fontFamily: heading }}>{profile.professionalTitle}</p>
              )}
              {profile?.bio && <p className="text-sm opacity-75 leading-relaxed">{profile.bio}</p>}
              {activeSocials.length > 0 && (
                <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs uppercase tracking-widest font-bold">
                  {activeSocials.map((s) => (
                    <a key={s.key} href={profile.socialLinks[s.key]} target="_blank" rel="noreferrer" className="hover:underline">
                      {s.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </header>
        )}

        {sections.map((key, index) => (
          <RevealOnScroll key={key} disabled={disableReveal}>
            <section className="grid grid-cols-1 md:grid-cols-12 gap-6 py-14 border-b" style={{ borderColor: rule }}>
              <div className="md:col-span-3">
                <p className="text-6xl font-black leading-none" style={{ color: colors.primary, fontFamily: heading }}>
                  {String(index + 1).padStart(2, '0')}
                </p>
                <h2 className="mt-3 text-sm font-bold uppercase tracking-[.2em]">{SECTION_TITLES[key]}</h2>
              </div>
              <div className="md:col-span-9">{renderBody(key)}</div>
            </section>
          </RevealOnScroll>
        ))}

        <footer className="py-8 text-xs uppercase tracking-[.2em] opacity-50 flex justify-between">
          <span>{profile?.fullName}</span>
          <span>© {new Date().getFullYear()}</span>
        </footer>
      </div>
    </div>
  );
}
