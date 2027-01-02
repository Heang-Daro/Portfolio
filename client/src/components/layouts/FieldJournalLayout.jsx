import { RevealOnScroll, getContrastText, getInitials } from './layoutUtils.jsx';
import {
  CertificateLink,
  ProfileLinks,
  ProjectLinks,
  SECTION_LABELS,
  formatPeriod,
  getSkillLevel,
  getVisibleSections,
  nameSize,
  tint,
} from './layoutParts.jsx';

const LEAF = 'M0 0 C18 -34 62 -46 104 -30 C82 4 38 22 0 0 Z';
const LEAF_SHADE = 'M0 0 C34 -8 70 -18 104 -30 C82 4 38 22 0 0 Z';
const LEAF_VEINS = 'M0 0 C34 -8 70 -18 104 -30 M28 -7 L40 -26 M50 -13 L64 -32 M34 -8 L50 6 M58 -16 L74 -4';

const SPECIMEN_LEAVES = [
  { x: 196, y: 452, r: -8, s: 1.25 },
  { x: 198, y: 420, r: 196, s: 1.2, flip: true },
  { x: 203, y: 350, r: -18, s: 1.15 },
  { x: 205, y: 318, r: 206, s: 1.05, flip: true },
  { x: 211, y: 262, r: -28, s: 0.9 },
  { x: 213, y: 236, r: 214, s: 0.8, flip: true },
];

function Leaf({ x, y, r, s, flip = false, colors }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s} ${flip ? -s : s})`}>
      <path d={LEAF} fill={colors.primary} />
      <path d={LEAF_SHADE} fill={colors.text} opacity="0.22" />
      <path d={LEAF_VEINS} fill="none" stroke={colors.surface} strokeWidth="1.6" opacity="0.65" />
    </g>
  );
}

function Flower({ x, y, s, colors }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <path d="M0 0 C-26 -20 -24 -58 0 -68 C24 -58 26 -20 0 0 Z" fill={colors.accent} />
          <path d="M0 0 C10 -18 16 -50 0 -68 C24 -58 26 -20 0 0 Z" fill={colors.text} opacity="0.16" />
          <path d="M0 -12 V-50" stroke={colors.surface} strokeWidth="1.6" opacity="0.6" />
        </g>
      ))}
      <circle r="13" fill="#f2c14e" />
      <circle r="13" fill="none" stroke={colors.text} strokeWidth="1.5" strokeDasharray="2 4" opacity="0.7" />
    </g>
  );
}

function PressedSpecimen({ colors }) {
  return (
    <svg viewBox="0 0 420 560" className="h-full w-full" aria-hidden="true">
      <g fill="none" stroke={colors.primary} strokeLinecap="round">
        <path d="M188 545 C196 420 206 300 222 130" strokeWidth="7" />
        <path d="M212 250 C240 215 284 200 306 176" strokeWidth="5" />
        <path d="M216 205 C190 176 150 168 128 140" strokeWidth="5" />
      </g>
      {SPECIMEN_LEAVES.map((leaf) => (
        <Leaf key={leaf.y} {...leaf} colors={colors} />
      ))}
      <Flower x={224} y={104} s={1.2} colors={colors} />
      <Flower x={314} y={168} s={0.8} colors={colors} />
      <Flower x={120} y={132} s={0.72} colors={colors} />
      <rect x="150" y="496" width="84" height="18" fill={colors.background} stroke={tint(colors.text, 20)} transform="rotate(-6 190 505)" />
    </svg>
  );
}

function Tape({ colors, className = '' }) {
  return (
    <span
      className={`absolute z-10 h-6 w-20 ${className}`}
      style={{ backgroundColor: tint(colors.accent, 38) }}
      aria-hidden="true"
    />
  );
}

export function FieldJournalLayout(props) {
  const {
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
    activeSocials,
  } = props;

  const headingFont = `${typography.headingFont}, Georgia, "Times New Roman", serif`;
  const sections = getVisibleSections(props);
  const sheetText = getContrastText(colors.surface, colors.text);
  const sheet = { backgroundColor: colors.surface, color: sheetText };
  const rule = tint(colors.text, 24);

  const renderAbout = () => (
    <header key="about" className="relative grid grid-cols-1 @3xl:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] @3xl:gap-12">
      <div className="min-w-0 py-10 @3xl:self-center @3xl:py-20">
        <div className="relative mb-7 inline-block -rotate-2 p-2 pb-3 shadow-md" style={sheet}>
          <Tape colors={colors} className="-top-3 left-1/2 -translate-x-1/2 rotate-3" />
          {profile?.profilePhotoUrl ? (
            <img src={profile.profilePhotoUrl} alt={profile.fullName} className="h-32 w-32 object-cover" />
          ) : (
            <span
              className="flex h-32 w-32 items-center justify-center text-5xl"
              style={{ backgroundColor: tint(colors.primary, 16), fontFamily: headingFont }}
            >
              {getInitials(profile?.fullName)}
            </span>
          )}
        </div>
        <h1 className={`font-semibold leading-[1.02] tracking-tight ${nameSize(profile?.fullName, 'text-5xl @3xl:text-7xl', 'text-3xl @3xl:text-5xl')}`} style={{ fontFamily: headingFont }}>
          {profile?.fullName || 'Your name'}
        </h1>
        {profile?.professionalTitle && (
          <p className="mt-3 text-2xl italic" style={{ color: colors.primary, fontFamily: headingFont }}>
            {profile.professionalTitle}
          </p>
        )}
        {profile?.bio && <p className="mt-5 max-w-xl text-lg leading-relaxed whitespace-pre-line">{profile.bio}</p>}
        <ProfileLinks profile={profile} activeSocials={activeSocials} className="mt-5" />
      </div>
      <div className="relative mx-auto w-full max-w-xs p-4 shadow-md @3xl:max-w-none @3xl:self-stretch @3xl:p-8" style={sheet}>
        <PressedSpecimen colors={colors} />
      </div>
    </header>
  );

  const renderBody = (key) => {
    if (key === 'projects') {
      return (
        <div className="grid grid-cols-1 gap-x-8 gap-y-10 @2xl:grid-cols-2">
          {projects.map((proj, i) => (
            <article
              key={proj._id}
              className={`relative flex flex-col p-4 shadow-md ${
                i === projects.length - 1 && i % 2 === 0 ? '@2xl:col-span-2 @2xl:flex-row @2xl:gap-6' : ''
              }`}
              style={sheet}
            >
              <Tape colors={colors} className={i % 2 ? '-top-3 right-8 rotate-6' : '-top-3 left-8 -rotate-6'} />
              {proj.thumbnailUrl && (
                <img src={proj.thumbnailUrl} alt="" className="aspect-[4/3] w-full min-w-0 flex-1 object-cover" />
              )}
              <div className="flex min-w-0 flex-1 flex-col pt-4">
                <h3 className="text-2xl font-semibold leading-tight" style={{ fontFamily: headingFont }}>
                  {proj.title}
                </h3>
                <p className="mt-2 leading-relaxed line-clamp-6">{proj.description}</p>
                {proj.technologies?.length > 0 && (
                  <p className="mt-3 italic" style={{ color: colors.primary, fontFamily: headingFont }}>
                    {proj.technologies.join(', ')}
                  </p>
                )}
                <ProjectLinks project={proj} onProjectClick={onProjectClick} className="mt-auto pt-3" />
              </div>
            </article>
          ))}
        </div>
      );
    }

    if (key === 'skills') {
      return (
        <ul className="grid grid-cols-1 gap-x-10 gap-y-2 @xl:grid-cols-2">
          {skills.map((skill) => (
            <li key={skill._id} className="flex items-center gap-4 border-b py-3" style={{ borderColor: rule }}>
              <span
                className="flex w-24 shrink-0"
                role="img"
                aria-label={skill.proficiencyLevel || 'Intermediate'}
              >
                {[1, 2, 3, 4].map((n) => (
                  <svg key={n} viewBox="-4 -46 112 60" className="-mr-1 h-6 w-7 -rotate-45" aria-hidden="true">
                    <path
                      d={LEAF}
                      fill={n <= getSkillLevel(skill) ? colors.primary : 'none'}
                      stroke={colors.primary}
                      strokeWidth="5"
                      opacity={n <= getSkillLevel(skill) ? 1 : 0.45}
                    />
                  </svg>
                ))}
              </span>
              <span className="min-w-0">
                <span className="block text-lg font-semibold leading-snug" style={{ fontFamily: headingFont }}>
                  {skill.name}
                </span>
                <span className="block text-sm opacity-75">{skill.category}</span>
              </span>
            </li>
          ))}
        </ul>
      );
    }

    if (key === 'experience' || key === 'education') {
      const entries =
        key === 'experience'
          ? experience.map((e) => ({ ...e, title: e.position, place: [e.company, e.location] }))
          : education.map((e) => ({ ...e, title: e.degree, place: [e.fieldOfStudy, e.institution] }));
      return (
        <ol>
          {entries.map((entry) => (
            <li
              key={entry._id}
              className="grid grid-cols-1 gap-x-8 gap-y-1 border-b py-5 first:pt-0 last:border-0 @2xl:grid-cols-[9rem_minmax(0,1fr)]"
              style={{ borderColor: rule }}
            >
              <p className="text-lg italic" style={{ color: colors.accent, fontFamily: headingFont }}>
                {formatPeriod(entry)}
              </p>
              <div className="min-w-0">
                <h3 className="text-xl font-semibold leading-snug" style={{ fontFamily: headingFont }}>
                  {entry.title}
                </h3>
                <p className="font-medium opacity-80">{entry.place.filter(Boolean).join(', ')}</p>
                {entry.description && (
                  <p className="mt-2 max-w-2xl leading-relaxed whitespace-pre-line">{entry.description}</p>
                )}
              </div>
            </li>
          ))}
        </ol>
      );
    }

    return (
      <ul className="grid grid-cols-1 gap-6 @2xl:grid-cols-2">
        {certificates.map((cert) => (
          <li key={cert._id} className="border-2 p-5" style={{ ...sheet, borderColor: colors.primary }}>
            {cert.imageUrl && (
              <img src={cert.imageUrl} alt={cert.title} className="mb-4 aspect-[4/3] w-full bg-white object-contain" />
            )}
            <h3 className="text-xl font-semibold leading-snug" style={{ fontFamily: headingFont }}>
              {cert.title}
            </h3>
            <p className="font-medium opacity-80">
              {[cert.issuer, formatPeriod({ startDate: cert.issueDate })].filter(Boolean).join(', ')}
            </p>
            {cert.description && <p className="mt-2 leading-relaxed">{cert.description}</p>}
            <CertificateLink certificate={cert} />
          </li>
        ))}
      </ul>
    );
  };

  return (
    <div
      className="ph-form-tokens @container min-h-full"
      style={{
        backgroundColor: colors.background,
        color: colors.text,
        fontFamily: `${typography.bodyFont}, system-ui, sans-serif`,
        '--ph-form-button': colors.primary,
        '--ph-form-button-text': getContrastText(colors.primary),
      }}
    >
      <div className="mx-auto max-w-6xl px-5 pb-16 @2xl:px-10">
        {sections.map((key) => {
          if (key === 'about') return renderAbout();
          if (key === 'contact') {
            return (
              <section key="contact" className="mt-12 p-6 shadow-md @2xl:p-10" style={sheet}>
                {contactSection}
              </section>
            );
          }
          return (
            <section
              key={key}
              className="grid grid-cols-1 gap-x-10 gap-y-6 pt-14 @4xl:grid-cols-[11rem_minmax(0,1fr)]"
            >
              <h2 className="text-3xl font-semibold leading-tight @2xl:text-4xl @4xl:text-3xl" style={{ fontFamily: headingFont }}>
                {SECTION_LABELS[key]}
              </h2>
              <RevealOnScroll disabled={disableReveal} className="min-w-0">
                {renderBody(key)}
              </RevealOnScroll>
            </section>
          );
        })}
      </div>
    </div>
  );
}
