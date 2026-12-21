import { ArrowUpRight, Briefcase, Code2, GraduationCap, MapPin } from 'lucide-react';
import { getContrastText } from './layoutUtils.jsx';

export function NeoBrutalismLayout({
  profile,
  education,
  experience,
  skills,
  projects,
  contactSection,
  onProjectClick,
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
  const surfaceText = getContrastText(colors.surface, '#000000');
  const primaryText = getContrastText(colors.primary, '#000000');
  const accentText = getContrastText(colors.accent, '#000000');
  const brutalCard = {
    backgroundColor: colors.surface,
    color: surfaceText,
    border: '3px solid #000000',
    boxShadow: '6px 6px 0px #000000',
  };

  const renderSection = (key) => {
    if (key === 'about' && showAbout) {
      return (
        <header key="about" className="space-y-6">
          <div className="p-6 sm:p-10 rounded-none" style={{ ...brutalCard, backgroundColor: colors.surface }}>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              {profile?.profilePhotoUrl && (
                <img
                  src={profile.profilePhotoUrl}
                  alt={profile.fullName}
                  className="h-24 w-24 object-cover border-[3px] border-black"
                  style={{ boxShadow: '4px 4px 0px #000000' }}
                />
              )}
              <div>
                <span
                  className="inline-block px-3 py-1 text-xs font-black uppercase tracking-wider border-2 border-black mb-2"
                  style={{ backgroundColor: colors.primary, color: primaryText }}
                >
                  @{profile?.username || 'creator'}
                </span>
                <h1
                  className="text-3xl sm:text-6xl font-black uppercase tracking-tight leading-none"
                  style={{ fontFamily: `${typography.headingFont}, system-ui, sans-serif` }}
                >
                  {profile?.fullName || 'Portfolio Owner'}
                </h1>
                {profile?.professionalTitle && (
                  <p className="text-lg font-bold mt-2">{profile.professionalTitle}</p>
                )}
              </div>
            </div>
            {profile?.bio && <p className="mt-5 text-base font-medium leading-relaxed">{profile.bio}</p>}
            <div className="mt-5 flex flex-wrap gap-3">
              {profile?.location && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold border-2 border-black bg-white text-black">
                  <MapPin className="h-3.5 w-3.5" /> {profile.location}
                </span>
              )}
              {activeSocials.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.key}
                    href={profile.socialLinks[s.key]}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-black uppercase border-2 border-black transition-transform hover:-translate-y-0.5"
                    style={{ backgroundColor: colors.accent, color: accentText, boxShadow: '3px 3px 0px #000000' }}
                  >
                    {Icon && <Icon className="h-3.5 w-3.5 shrink-0" />}
                    {s.label} <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                );
              })}
            </div>
          </div>
        </header>
      );
    }

    if (key === 'projects' && showProjects) {
      return (
        <section key="projects" className="space-y-4">
          <h2 className="text-2xl font-black uppercase tracking-tight">Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((proj, idx) => (
              <article
                key={proj._id}
                className="p-5 flex flex-col justify-between gap-4 transition-transform hover:-translate-y-1"
                style={{
                  ...brutalCard,
                  backgroundColor: idx % 2 === 0 ? colors.surface : '#ffffff',
                  color: idx % 2 === 0 ? surfaceText : '#000000',
                }}
              >
                <div className="space-y-3">
                  {proj.thumbnailUrl && (
                    <img
                      src={proj.thumbnailUrl}
                      alt={proj.title}
                      className="w-full aspect-video object-cover border-2 border-black"
                    />
                  )}
                  <h3 className="text-xl font-black">{proj.title}</h3>
                  <p className="text-sm font-medium">{proj.description}</p>
                  {proj.technologies?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {proj.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs font-bold px-2 py-0.5 border-2 border-black"
                          style={{ backgroundColor: colors.primary, color: primaryText }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                {(proj.githubUrl || proj.liveDemoUrl) && (
                  <div className="flex flex-wrap gap-3 pt-2">
                    {proj.liveDemoUrl && (
                      <a
                        href={proj.liveDemoUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => onProjectClick?.(proj._id)}
                        className="px-3 py-1.5 text-xs font-black uppercase border-2 border-black"
                        style={{ backgroundColor: colors.accent, color: accentText, boxShadow: '3px 3px 0px #000000' }}
                      >
                        Live Demo ↗
                      </a>
                    )}
                    {proj.githubUrl && (
                      <a
                        href={proj.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        onClick={() => onProjectClick?.(proj._id)}
                        className="px-3 py-1.5 text-xs font-black uppercase border-2 border-black bg-white"
                        style={{ boxShadow: '3px 3px 0px #000000' }}
                      >
                        Code
                      </a>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'skills' && showSkills) {
      return (
        <section key="skills" className="p-6 space-y-4" style={{ ...brutalCard, backgroundColor: colors.accent, color: '#000000' }}>
          <h2 className="text-2xl font-black uppercase flex items-center gap-2">
            <Code2 className="h-5 w-5" /> Skills
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {skills.map((skill) => (
              <span
                key={skill._id}
                className="px-3 py-1.5 text-xs font-black uppercase border-2 border-black bg-white"
                style={{ boxShadow: '3px 3px 0px #000000' }}
              >
                {skill.name}
              </span>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'experience' && showExp) {
      return (
        <section key="experience" className="space-y-4">
          <h2 className="text-2xl font-black uppercase flex items-center gap-2">
            <Briefcase className="h-5 w-5" /> Experience
          </h2>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp._id} className="p-5" style={{ ...brutalCard, backgroundColor: '#ffffff', color: '#000000' }}>
                <div className="flex flex-wrap justify-between gap-2">
                  <h3 className="text-lg font-black">{exp.position}</h3>
                  <span className="text-xs font-bold px-2 py-0.5 border-2 border-black" style={{ backgroundColor: colors.primary }}>
                    {exp.startDate?.slice(0, 4)} — {exp.isCurrent ? 'NOW' : exp.endDate?.slice(0, 4)}
                  </span>
                </div>
                <p className="text-sm font-bold mt-1">{exp.company}</p>
                {exp.description && <p className="text-sm mt-2">{exp.description}</p>}
              </div>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'education' && showEdu) {
      return (
        <section key="education" className="space-y-4">
          <h2 className="text-2xl font-black uppercase flex items-center gap-2">
            <GraduationCap className="h-5 w-5" /> Education
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {education.map((edu) => (
              <div key={edu._id} className="p-5" style={{ ...brutalCard, backgroundColor: '#ffffff', color: '#000000' }}>
                <h3 className="font-black text-base">{edu.degree}</h3>
                <p className="text-sm font-bold mt-1">{edu.institution}</p>
              </div>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'contact' && showContact) {
      return (
        <section key="contact" className="p-6 sm:p-8" style={{ ...brutalCard, backgroundColor: '#ffffff', color: '#000000' }}>
          {contactSection}
        </section>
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
      className="min-h-full py-10 px-4 sm:px-8"
    >
      <div className="max-w-5xl mx-auto space-y-10">
        {sectionOrder.map((k) => renderSection(k))}
      </div>
    </div>
  );
}
