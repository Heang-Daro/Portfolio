import { Shield, Swords, Trophy } from 'lucide-react';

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
  showAbout,
  showExp,
  showEdu,
  showSkills,
  showProjects,
  showContact,
}) {
  const playerLevel = Math.max(10, skills.length * 3 + projects.length * 4 + experience.length * 5);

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
        {showAbout && (
          <div className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-6 items-stretch">
            {/* Character Card */}
            <div
              className="rounded-2xl border-2 p-6 flex flex-col items-center text-center justify-center gap-3"
              style={{ backgroundColor: colors.surface, borderColor: colors.primary }}
            >
              {profile?.profilePhotoUrl ? (
                <img src={profile.profilePhotoUrl} alt={profile.fullName} className="h-24 w-24 rounded-full object-cover border-4" style={{ borderColor: colors.primary }} />
              ) : (
                <div className="h-24 w-24 rounded-full flex items-center justify-center text-2xl font-black" style={{ backgroundColor: colors.primary, color: '#09090b' }}>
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

            {/* Bio & Skill XP Bars */}
            <div className="rounded-2xl border p-6 space-y-4" style={{ backgroundColor: colors.surface, borderColor: `${colors.text}20` }}>
              {profile?.bio && <p className="text-sm opacity-85 leading-relaxed">{profile.bio}</p>}
              {showSkills && (
                <div className="space-y-2.5 pt-2">
                  <p className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5" style={{ color: colors.accent }}>
                    <Shield className="h-3.5 w-3.5" /> Skill Stats
                  </p>
                  {skills.slice(0, 6).map((skill) => {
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
              )}
            </div>
          </div>
        )}

        {sectionOrder.map((key) => {
          if (key === 'projects' && showProjects) {
            return (
              <section key="projects" className="space-y-4">
                <h2 className="text-xl font-black flex items-center gap-2" style={{ color: colors.primary }}>
                  <Swords className="h-5 w-5" /> Completed Quests
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {projects.map((proj) => (
                    <div key={proj._id} className="p-5 rounded-2xl border-2 space-y-2" style={{ backgroundColor: colors.surface, borderColor: `${colors.primary}66` }}>
                      <h3 className="font-bold text-lg">⚔ {proj.title}</h3>
                      <p className="text-sm opacity-80">{proj.description}</p>
                      {proj.liveDemoUrl && (
                        <a href={proj.liveDemoUrl} target="_blank" rel="noreferrer" onClick={() => onProjectClick?.(proj._id)} className="inline-block text-xs font-bold pt-1" style={{ color: colors.accent }}>
                          Inspect Quest ↗
                        </a>
                      )}
                    </div>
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
