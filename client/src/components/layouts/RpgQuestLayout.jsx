import { Shield, Swords, Trophy } from 'lucide-react';
import { getContrastText } from './layoutUtils.jsx';

const LEVEL_PERCENT = {
  Beginner: 35,
  Intermediate: 60,
  Advanced: 82,
  Expert: 95,
};

export function RpgQuestLayout({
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
  const playerLevel = Math.max(10, skills.length * 3 + projects.length * 4 + experience.length * 5);
  const badgeText = getContrastText(colors.primary, '#09090b');

  return (
    <div
      style={{
        backgroundColor: colors.background,
        color: colors.text,
        fontFamily: `${typography.bodyFont}, system-ui, sans-serif`,
      }}
      className="min-h-full py-10 px-4 sm:px-8"
    >
      <div className="max-w-5xl mx-auto space-y-8">
        {sectionOrder.map((key) => {
          if (key === 'about' && showAbout) {
            return (
              <div key="about" className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-6 items-stretch">
                <div
                  className="rounded-2xl border-2 p-6 flex flex-col items-center text-center justify-center gap-3"
                  style={{ backgroundColor: colors.surface, borderColor: colors.primary }}
                >
                  {profile?.profilePhotoUrl ? (
                    <img src={profile.profilePhotoUrl} alt={profile.fullName} className="h-24 w-24 rounded-full object-cover border-4" style={{ borderColor: colors.primary }} />
                  ) : (
                    <div className="h-24 w-24 rounded-full flex items-center justify-center text-2xl font-black" style={{ backgroundColor: colors.primary, color: badgeText }}>
                      LVL {playerLevel}
                    </div>
                  )}
                  <h1 className="text-xl font-black" style={{ fontFamily: `${typography.headingFont}, system-ui, sans-serif` }}>
                    {profile?.fullName || 'Hero'}
                  </h1>
                  <span className="text-xs font-bold px-3 py-1 rounded-full" style={{ backgroundColor: `${colors.primary}25`, color: colors.primary }}>
                    LVL {playerLevel} · {profile?.professionalTitle || 'Adventurer'}
                  </span>
                </div>

                <div className="rounded-2xl border p-6 flex flex-col justify-between gap-4" style={{ backgroundColor: colors.surface, borderColor: `${colors.text}20` }}>
                  {profile?.bio && <p className="text-sm opacity-85 leading-relaxed">{profile.bio}</p>}
                  {activeSocials.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {activeSocials.map((s) => {
                        const Icon = s.icon;
                        return (
                          <a
                            key={s.key}
                            href={profile.socialLinks[s.key]}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full border"
                            style={{ borderColor: `${colors.accent}55`, color: colors.accent }}
                          >
                            <Icon className="h-3.5 w-3.5 shrink-0" />
                            {s.label}
                          </a>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            );
          }

          if (key === 'skills' && showSkills) {
            return (
              <section key="skills" className="rounded-2xl border p-6 space-y-3" style={{ backgroundColor: colors.surface, borderColor: `${colors.text}20` }}>
                <h2 className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5" style={{ color: colors.accent }}>
                  <Shield className="h-4 w-4" /> Skill Stats
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {skills.map((skill) => {
                    const pct = LEVEL_PERCENT[skill.proficiencyLevel] || 65;
                    return (
                      <div key={skill._id} className="space-y-1">
                        <div className="flex justify-between text-xs font-semibold">
                          <span>{skill.name}</span>
                          <span style={{ color: colors.accent }}>{pct}%</span>
                        </div>
                        <div className="h-2.5 rounded-full bg-black/40 overflow-hidden">
                          <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: colors.primary }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          }

          if (key === 'projects' && showProjects) {
            return (
              <section key="projects" className="space-y-4">
                <h2 className="text-xl font-black flex items-center gap-2" style={{ color: colors.primary }}>
                  <Swords className="h-5 w-5" /> Completed Quests
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {projects.map((proj) => (
                    <article key={proj._id} className="p-5 rounded-2xl border-2 space-y-3 flex flex-col justify-between" style={{ backgroundColor: colors.surface, borderColor: `${colors.primary}66` }}>
                      <div className="space-y-2">
                        {proj.thumbnailUrl && (
                          <img src={proj.thumbnailUrl} alt={proj.title} className="w-full aspect-video object-cover rounded-xl" />
                        )}
                        <h3 className="font-bold text-lg">⚔ {proj.title}</h3>
                        <p className="text-sm opacity-80">{proj.description}</p>
                      </div>
                      {(proj.liveDemoUrl || proj.githubUrl) && (
                        <div className="flex gap-4 text-xs font-bold pt-1">
                          {proj.liveDemoUrl && (
                            <a href={proj.liveDemoUrl} target="_blank" rel="noreferrer" onClick={() => onProjectClick?.(proj._id)} style={{ color: colors.accent }}>
                              Inspect Quest ↗
                            </a>
                          )}
                          {proj.githubUrl && (
                            <a href={proj.githubUrl} target="_blank" rel="noreferrer" onClick={() => onProjectClick?.(proj._id)} className="opacity-75 hover:opacity-100">
                              Guild Code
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

          if (key === 'experience' && showExp) {
            return (
              <section key="experience" className="space-y-3">
                <h2 className="text-xl font-black flex items-center gap-2" style={{ color: colors.accent }}>
                  <Trophy className="h-5 w-5" /> Guild History
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {experience.map((exp) => (
                    <div key={exp._id} className="p-4 rounded-xl border" style={{ backgroundColor: colors.surface, borderColor: `${colors.text}1f` }}>
                      <p className="font-bold text-sm">{exp.position}</p>
                      <p className="text-xs opacity-75">{exp.company}</p>
                    </div>
                  ))}
                </div>
              </section>
            );
          }

          if (key === 'education' && showEdu) {
            return (
              <section key="education" className="p-5 rounded-2xl border space-y-2" style={{ backgroundColor: colors.surface, borderColor: `${colors.text}1f` }}>
                <h2 className="font-bold text-sm uppercase tracking-wider opacity-75">Training & Academy</h2>
                {education.map((edu) => (
                  <p key={edu._id} className="text-sm">{edu.degree} — {edu.institution}</p>
                ))}
              </section>
            );
          }

          if (key === 'contact' && showContact) {
            return (
              <section key="contact" className="p-6 rounded-2xl border" style={{ backgroundColor: colors.surface, borderColor: `${colors.text}1f` }}>
                {contactSection}
              </section>
            );
          }

          return null;
        })}
      </div>
    </div>
  );
}
