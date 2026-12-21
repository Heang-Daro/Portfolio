import { ExternalLink, Github } from 'lucide-react';
import { RevealOnScroll } from './layoutUtils.jsx';

export function CreativeGalleryLayout({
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
  const headingStyle = { fontFamily: `${typography.headingFont}, serif` };

  const renderSection = (key) => {
    if (key === 'about' && showAbout) {
      return (
        <header key="about" className="space-y-6 text-center max-w-3xl mx-auto animate-fade-in-up">
          {profile?.profilePhotoUrl && (
            <img
              src={profile.profilePhotoUrl}
              alt={profile.fullName}
              className="h-24 w-24 rounded-full object-cover mx-auto border-4 shadow-xl"
              style={{ borderColor: colors.primary }}
            />
          )}
          <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-none" style={headingStyle}>
            {profile?.fullName || 'Creator'}
          </h1>
          {profile?.professionalTitle && (
            <p className="text-xl font-medium" style={{ color: colors.primary }}>
              {profile.professionalTitle}
            </p>
          )}
          {profile?.bio && <p className="text-base opacity-80 leading-relaxed">{profile.bio}</p>}
          <div className="flex flex-wrap justify-center gap-3">
            {profile?.website && (
              <a
                href={profile.website}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-1.5 rounded-full text-xs font-semibold border"
                style={{ borderColor: `${colors.primary}55`, color: colors.primary }}
              >
                Website
              </a>
            )}
            {activeSocials.map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.key}
                  href={profile.socialLinks[s.key]}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold border"
                  style={{ borderColor: `${colors.primary}55`, color: colors.primary }}
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" />
                  {s.label}
                </a>
              );
            })}
          </div>
        </header>
      );
    }

    if (key === 'projects' && showProjects) {
      return (
        <RevealOnScroll key="projects" disabled={disableReveal}>
          <section className="space-y-6">
            <h2 className="text-2xl font-bold text-center" style={headingStyle}>
              Portfolio Showcase
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {projects.map((proj) => (
                <article
                  key={proj._id}
                  className="group rounded-3xl overflow-hidden border shadow-lg flex flex-col justify-between"
                  style={{ backgroundColor: colors.surface, borderColor: `${colors.text}18` }}
                >
                  <div>
                    <div className="aspect-video overflow-hidden relative">
                      {proj.thumbnailUrl ? (
                        <img
                          src={proj.thumbnailUrl}
                          alt={proj.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div
                          className="w-full h-full flex items-center justify-center text-2xl font-black px-4 text-center"
                          style={{ background: `linear-gradient(135deg, ${colors.primary}33, ${colors.accent}33)` }}
                        >
                          {proj.title}
                        </div>
                      )}
                    </div>
                    <div className="p-6 space-y-2.5">
                      <h3 className="text-xl font-bold" style={headingStyle}>
                        {proj.title}
                      </h3>
                      <p className="text-sm opacity-80">{proj.description}</p>
                      {proj.technologies?.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {proj.technologies.map((t) => (
                            <span
                              key={t}
                              className="text-xs px-2.5 py-0.5 rounded-full"
                              style={{ backgroundColor: `${colors.primary}18`, color: colors.primary }}
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                  {(proj.liveDemoUrl || proj.githubUrl) && (
                    <div className="px-6 pb-6 flex items-center gap-4 text-sm font-semibold">
                      {proj.liveDemoUrl && (
                        <a
                          href={proj.liveDemoUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={() => onProjectClick?.(proj._id)}
                          className="inline-flex items-center gap-1.5"
                          style={{ color: colors.primary }}
                        >
                          Explore Project <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                      {proj.githubUrl && (
                        <a
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          onClick={() => onProjectClick?.(proj._id)}
                          className="inline-flex items-center gap-1 opacity-75 hover:opacity-100"
                        >
                          <Github className="h-4 w-4" /> Source
                        </a>
                      )}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>
        </RevealOnScroll>
      );
    }

    if (key === 'experience' && showExp) {
      return (
        <RevealOnScroll key="experience" disabled={disableReveal}>
          <section className="p-6 rounded-2xl border space-y-4" style={{ backgroundColor: colors.surface, borderColor: `${colors.text}18` }}>
            <h2 className="text-lg font-bold" style={headingStyle}>Experience</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {experience.map((e) => (
                <div key={e._id} className="text-sm">
                  <p className="font-semibold">{e.position}</p>
                  <p className="text-xs opacity-70">{e.company} · {e.startDate?.slice(0, 4)}</p>
                </div>
              ))}
            </div>
          </section>
        </RevealOnScroll>
      );
    }

    if (key === 'education' && showEdu) {
      return (
        <RevealOnScroll key="education" disabled={disableReveal}>
          <section className="p-6 rounded-2xl border space-y-4" style={{ backgroundColor: colors.surface, borderColor: `${colors.text}18` }}>
            <h2 className="text-lg font-bold" style={headingStyle}>Education</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {education.map((e) => (
                <div key={e._id} className="text-sm">
                  <p className="font-semibold">{e.degree}</p>
                  <p className="text-xs opacity-70">{e.institution}</p>
                </div>
              ))}
            </div>
          </section>
        </RevealOnScroll>
      );
    }

    if (key === 'skills' && showSkills) {
      return (
        <RevealOnScroll key="skills" disabled={disableReveal}>
          <section className="p-6 rounded-2xl border space-y-3" style={{ backgroundColor: colors.surface, borderColor: `${colors.text}18` }}>
            <h2 className="text-lg font-bold" style={headingStyle}>Capabilities</h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((s) => (
                <span key={s._id} className="text-xs px-3 py-1 rounded-full" style={{ backgroundColor: `${colors.primary}20`, color: colors.primary }}>
                  {s.name}
                </span>
              ))}
            </div>
          </section>
        </RevealOnScroll>
      );
    }

    if (key === 'contact' && showContact) {
      return (
        <RevealOnScroll key="contact" disabled={disableReveal}>
          <section className="p-6 sm:p-8 rounded-3xl border" style={{ backgroundColor: colors.surface, borderColor: `${colors.text}18` }}>
            {contactSection}
          </section>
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
      className="min-h-full py-10 sm:py-12 px-5 sm:px-6"
    >
      <div className="max-w-5xl mx-auto space-y-12">
        {sectionOrder.map((k) => renderSection(k))}
      </div>
    </div>
  );
}
