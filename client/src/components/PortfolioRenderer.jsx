import { ExternalLink, Github, Globe, Mail, MapPin, Phone } from 'lucide-react';

export function PortfolioRenderer({
  profile,
  portfolio,
  education = [],
  experience = [],
  skills = [],
  projects = [],
  contactSection = null,
  onProjectClick = null,
}) {
  const themeSlug = portfolio?.themeSlug || 'modern';
  const colors = portfolio?.themeSettings?.colors || {
    primary: '#6366f1',
    background: '#09090b',
    surface: '#18181b',
    text: '#f4f4f5',
    accent: '#38bdf8',
  };
  const typography = portfolio?.themeSettings?.typography || {
    headingFont: 'Plus Jakarta Sans',
    bodyFont: 'Inter',
  };
  const sectionOrder = portfolio?.themeSettings?.sectionOrder || [
    'about',
    'experience',
    'education',
    'skills',
    'projects',
    'contact',
  ];
  const visibility = portfolio?.themeSettings?.sectionVisibility || {
    about: true,
    experience: true,
    education: true,
    skills: true,
    projects: true,
    contact: true,
  };

  const isDeveloper = themeSlug === 'developer';
  const isCreative = themeSlug === 'creative';

  const containerStyle = {
    backgroundColor: colors.background,
    color: colors.text,
    fontFamily: `${typography.bodyFont}, system-ui, sans-serif`,
  };

  const surfaceStyle = {
    backgroundColor: colors.surface,
    borderColor: `${colors.text}22`,
  };

  const headingStyle = {
    fontFamily: isDeveloper ? 'JetBrains Mono, monospace' : `${typography.headingFont}, system-ui, sans-serif`,
  };

  const renderSection = (key) => {
    if (visibility[key] === false) return null;

    if (key === 'about') {
      return (
        <section key="about" className="py-12 border-b" style={{ borderColor: `${colors.text}18` }}>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            {profile?.profilePhotoUrl && (
              <img
                src={profile.profilePhotoUrl}
                alt={profile.fullName}
                className="h-24 w-24 rounded-2xl object-cover border"
                style={{ borderColor: `${colors.primary}66` }}
              />
            )}
            <div className="space-y-2">
              {isDeveloper && (
                <p className="text-xs font-mono uppercase tracking-widest" style={{ color: colors.accent }}>
                  ~/portfolio/@{profile?.username}
                </p>
              )}
              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight" style={headingStyle}>
                {profile?.fullName || 'Portfolio Owner'}
              </h1>
              {profile?.professionalTitle && (
                <p className="text-lg sm:text-xl font-medium" style={{ color: colors.primary }}>
                  {profile.professionalTitle}
                </p>
              )}
              <div className="flex flex-wrap items-center gap-4 text-sm opacity-80 pt-1">
                {profile?.location && (
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4" />
                    {profile.location}
                  </span>
                )}
                {profile?.website && (
                  <a
                    href={profile.website}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline"
                  >
                    <Globe className="h-4 w-4" />
                    Website
                  </a>
                )}
                {profile?.emailVisible && profile?.publicEmail && (
                  <a href={`mailto:${profile.publicEmail}`} className="inline-flex items-center gap-1.5">
                    <Mail className="h-4 w-4" />
                    {profile.publicEmail}
                  </a>
                )}
                {profile?.phoneVisible && profile?.phone && (
                  <span className="inline-flex items-center gap-1.5">
                    <Phone className="h-4 w-4" />
                    {profile.phone}
                  </span>
                )}
              </div>
            </div>
          </div>
          {profile?.bio && (
            <p className="mt-6 text-base leading-relaxed max-w-3xl opacity-90 whitespace-pre-line">
              {profile.bio}
            </p>
          )}
        </section>
      );
    }

    if (key === 'experience' && experience.length > 0) {
      return (
        <section key="experience" className="py-10 border-b" style={{ borderColor: `${colors.text}18` }}>
          <h2 className="text-2xl font-bold mb-6" style={headingStyle}>
            Experience
          </h2>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp._id} className="p-5 rounded-xl border" style={surfaceStyle}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold">{exp.position}</h3>
                  <span className="text-xs opacity-75">
                    {exp.startDate?.slice(0, 7)} — {exp.isCurrent ? 'Present' : exp.endDate?.slice(0, 7) || ''}
                  </span>
                </div>
                <p className="text-sm font-medium mt-0.5" style={{ color: colors.primary }}>
                  {exp.company} {exp.location ? `· ${exp.location}` : ''}
                </p>
                {exp.description && <p className="mt-2 text-sm opacity-85 whitespace-pre-line">{exp.description}</p>}
              </div>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'education' && education.length > 0) {
      return (
        <section key="education" className="py-10 border-b" style={{ borderColor: `${colors.text}18` }}>
          <h2 className="text-2xl font-bold mb-6" style={headingStyle}>
            Education
          </h2>
          <div className="space-y-4">
            {education.map((edu) => (
              <div key={edu._id} className="p-5 rounded-xl border" style={surfaceStyle}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold">
                    {edu.degree}
                    {edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ''}
                  </h3>
                  <span className="text-xs opacity-75">
                    {edu.startDate?.slice(0, 7)} — {edu.isCurrent ? 'Present' : edu.endDate?.slice(0, 7) || ''}
                  </span>
                </div>
                <p className="text-sm font-medium mt-0.5" style={{ color: colors.primary }}>
                  {edu.institution}
                </p>
                {edu.description && <p className="mt-2 text-sm opacity-85">{edu.description}</p>}
              </div>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'skills' && skills.length > 0) {
      return (
        <section key="skills" className="py-10 border-b" style={{ borderColor: `${colors.text}18` }}>
          <h2 className="text-2xl font-bold mb-6" style={headingStyle}>
            Skills
          </h2>
          <div className="flex flex-wrap gap-2.5">
            {skills.map((skill) => (
              <div
                key={skill._id}
                className="px-3.5 py-2 rounded-lg border text-sm font-medium"
                style={surfaceStyle}
              >
                <span>{skill.name}</span>
                <span className="ml-2 text-xs opacity-70" style={{ color: colors.accent }}>
                  {skill.proficiencyLevel}
                </span>
              </div>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'projects' && projects.length > 0) {
      return (
        <section key="projects" className="py-10 border-b" style={{ borderColor: `${colors.text}18` }}>
          <h2 className="text-2xl font-bold mb-6" style={headingStyle}>
            Projects
          </h2>
          <div className={`grid grid-cols-1 ${isCreative ? 'md:grid-cols-2 gap-6' : 'md:grid-cols-2 gap-4'}`}>
            {projects.map((proj) => (
              <div key={proj._id} className="p-5 rounded-xl border flex flex-col justify-between gap-4" style={surfaceStyle}>
                <div>
                  {proj.thumbnailUrl && (
                    <img
                      src={proj.thumbnailUrl}
                      alt={proj.title}
                      className="w-full h-40 object-cover rounded-lg mb-4"
                    />
                  )}
                  <h3 className="text-lg font-semibold">{proj.title}</h3>
                  <p className="mt-2 text-sm opacity-85">{proj.description}</p>
                  {proj.technologies?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {proj.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs px-2 py-0.5 rounded"
                          style={{ backgroundColor: `${colors.primary}22`, color: colors.primary }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-4 text-sm pt-2">
                  {proj.githubUrl && (
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => onProjectClick?.(proj._id)}
                      className="inline-flex items-center gap-1.5 hover:underline"
                    >
                      <Github className="h-4 w-4" /> Code
                    </a>
                  )}
                  {proj.liveDemoUrl && (
                    <a
                      href={proj.liveDemoUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => onProjectClick?.(proj._id)}
                      className="inline-flex items-center gap-1.5 hover:underline"
                      style={{ color: colors.accent }}
                    >
                      <ExternalLink className="h-4 w-4" /> Live Demo
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      );
    }

    if (key === 'contact' && contactSection) {
      return (
        <section key="contact" className="py-10">
          {contactSection}
        </section>
      );
    }

    return null;
  };

  return (
    <div style={containerStyle} className="min-h-full rounded-2xl">
      <div className="max-w-4xl mx-auto px-6 py-8">
        {sectionOrder.map((sectionKey) => renderSection(sectionKey))}
      </div>
    </div>
  );
}
