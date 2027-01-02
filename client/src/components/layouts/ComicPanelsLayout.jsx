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

const INK = '#141414';

const BURST_POINTS = Array.from({ length: 28 }, (_, i) => {
  const radius = i % 2 === 0 ? 49 : 36;
  const angle = (i / 28) * Math.PI * 2;
  return `${(50 + radius * Math.cos(angle)).toFixed(1)},${(50 + radius * Math.sin(angle)).toFixed(1)}`;
}).join(' ');

function Burst({ children, color, className = 'relative' }) {
  return (
    <span className={`inline-flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <polygon points={BURST_POINTS} fill={color} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      </svg>
      <span className="relative font-black italic" style={{ color: getContrastText(color, INK) }}>
        {children}
      </span>
    </span>
  );
}

function halftone(color, size = 12) {
  return {
    backgroundImage: `radial-gradient(${color} 28%, transparent 30%)`,
    backgroundSize: `${size}px ${size}px`,
  };
}

export function ComicPanelsLayout(props) {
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

  const headingFont = `${typography.headingFont}, "Arial Black", Impact, sans-serif`;
  const sections = getVisibleSections(props);
  const panelText = getContrastText(colors.surface, colors.text);
  const panel = { backgroundColor: colors.surface, color: panelText, borderColor: INK };
  const titleStyle = { fontFamily: headingFont };
  const captionStyle = {
    backgroundColor: colors.accent,
    color: getContrastText(colors.accent, INK),
    borderColor: INK,
  };

  const renderAbout = () => (
    <header key="about" className="grid grid-cols-1 gap-4 @3xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <div
        className="relative flex min-h-72 items-end justify-center overflow-hidden border-4 @3xl:min-h-[30rem]"
        style={{
          borderColor: INK,
          backgroundColor: colors.accent,
          backgroundImage: `repeating-conic-gradient(from 0deg at 50% 62%, ${colors.accent} 0deg 9deg, ${colors.primary} 9deg 18deg)`,
        }}
      >
        {profile?.profilePhotoUrl ? (
          <img
            src={profile.profilePhotoUrl}
            alt={profile.fullName}
            className="relative mb-8 h-56 w-56 rounded-full border-[6px] object-cover contrast-125 saturate-150 @3xl:my-auto @3xl:h-72 @3xl:w-72"
            style={{ borderColor: INK }}
          />
        ) : (
          <Burst color={colors.surface} className="relative my-auto h-60 w-60 text-7xl">
            {getInitials(profile?.fullName)}
          </Burst>
        )}
        <p className="absolute left-3 top-3 border-[3px] px-3 py-1 text-sm font-bold" style={captionStyle}>
          Meet @{profile?.username}
        </p>
      </div>

      <div className="relative flex flex-col justify-between gap-8 overflow-hidden border-4 p-5 @2xl:p-9" style={panel}>
        <div
          className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full"
          style={halftone(tint(colors.primary, 22), 14)}
          aria-hidden="true"
        />
        <div className="relative">
          <h1
            className={`font-black uppercase italic leading-[0.9] tracking-tight ${nameSize(profile?.fullName, 'text-5xl @2xl:text-7xl', 'text-2xl @2xl:text-5xl')}`}
            style={{ ...titleStyle, color: colors.primary, textShadow: `3px 3px 0 ${INK}` }}
          >
            {profile?.fullName || 'Your name'}
          </h1>
          {profile?.professionalTitle && (
            <p className="mt-5 inline-block border-[3px] px-3 py-1.5 text-lg font-bold" style={captionStyle}>
              {profile.professionalTitle}
            </p>
          )}
        </div>
        {profile?.bio && (
          <div className="relative">
            <p
              className="relative rounded-[2rem] border-4 px-6 py-5 text-lg font-medium leading-relaxed whitespace-pre-line"
              style={panel}
            >
              {profile.bio}
            </p>
            <svg viewBox="0 0 50 40" className="absolute -top-[2.1rem] left-12 h-10 w-12" aria-hidden="true">
              <path d="M8 38 L2 2 L42 38" fill={colors.surface} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
              <path d="M10 40 H40" stroke={colors.surface} strokeWidth="6" />
            </svg>
          </div>
        )}
        <ProfileLinks profile={profile} activeSocials={activeSocials} className="relative" />
      </div>
    </header>
  );

  const renderBody = (key) => {
    if (key === 'projects') {
      return (
        <div className="grid grid-cols-1 gap-4 @2xl:grid-cols-6">
          {projects.map((proj, i) => {
            // Alternates wide and narrow panels; a final panel without a partner fills its row.
            const alone = i === projects.length - 1 && i % 2 === 0;
            const wide = i % 4 === 0 || i % 4 === 3;
            const span = alone ? '@2xl:col-span-6' : wide ? '@2xl:col-span-4' : '@2xl:col-span-2';
            return (
              <article key={proj._id} className={`flex flex-col border-4 ${span}`} style={panel}>
                <div className="relative h-52 border-b-4 @2xl:h-64" style={{ borderColor: INK }}>
                  {proj.thumbnailUrl ? (
                    <img src={proj.thumbnailUrl} alt="" className="h-full w-full object-cover contrast-110 saturate-125" />
                  ) : (
                    <div
                      className="h-full w-full"
                      style={{ backgroundColor: colors.accent, ...halftone(colors.primary, 16) }}
                    />
                  )}
                  <Burst color={colors.accent} className="absolute -bottom-7 right-3 h-20 w-20 text-2xl">
                    {i + 1}
                  </Burst>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="pr-20 text-2xl font-black italic leading-tight" style={titleStyle}>
                    {proj.title}
                  </h3>
                  <p className="mt-2 max-w-2xl leading-relaxed line-clamp-6">{proj.description}</p>
                  {proj.technologies?.length > 0 && (
                    <p className="mt-3 text-sm font-bold opacity-80">{proj.technologies.join(' + ')}</p>
                  )}
                  <ProjectLinks project={proj} onProjectClick={onProjectClick} className="mt-auto pt-3" />
                </div>
              </article>
            );
          })}
        </div>
      );
    }

    if (key === 'skills') {
      return (
        <ul className="grid grid-cols-1 gap-x-8 gap-y-5 border-4 p-5 @xl:grid-cols-2 @2xl:p-8" style={panel}>
          {skills.map((skill) => (
            <li key={skill._id}>
              <div className="flex items-baseline justify-between gap-3">
                <span className="min-w-0 text-lg font-bold">{skill.name}</span>
                <span className="shrink-0 text-sm font-medium">{skill.proficiencyLevel}</span>
              </div>
              <div className="mt-1.5 h-5 border-[3px]" style={{ borderColor: INK }} aria-hidden="true">
                <div
                  className="h-full"
                  style={{
                    width: `${getSkillLevel(skill) * 25}%`,
                    backgroundColor: colors.primary,
                    ...halftone(tint('#ffffff', 45), 7),
                  }}
                />
              </div>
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
        <ol className="grid grid-cols-1 gap-4 @2xl:grid-cols-2">
          {entries.map((entry, i) => (
            <li
              key={entry._id}
              className={`border-4 ${i === entries.length - 1 && i % 2 === 0 ? '@2xl:col-span-2' : ''}`}
              style={panel}
            >
              <p className="inline-block border-b-[3px] border-r-[3px] px-3 py-1 text-sm font-bold" style={captionStyle}>
                {formatPeriod(entry)}
              </p>
              <div className="px-5 pb-6 pt-4">
                <h3 className="text-xl font-black italic leading-tight @2xl:text-2xl" style={titleStyle}>
                  {entry.title}
                </h3>
                <p className="mt-1 font-bold">{entry.place.filter(Boolean).join(', ')}</p>
                {entry.description && (
                  <p className="mt-2 max-w-3xl leading-relaxed whitespace-pre-line">{entry.description}</p>
                )}
              </div>
            </li>
          ))}
        </ol>
      );
    }

    return (
      <ul className="grid grid-cols-1 gap-4 @2xl:grid-cols-2">
        {certificates.map((cert, i) => (
          <li
            key={cert._id}
            className={`flex flex-wrap items-center gap-5 border-4 p-5 ${
              i === certificates.length - 1 && i % 2 === 0 ? '@2xl:col-span-2' : ''
            }`}
            style={panel}
          >
            {cert.imageUrl ? (
              <img
                src={cert.imageUrl}
                alt={cert.title}
                className="w-40 border-[3px] bg-white object-contain"
                style={{ borderColor: INK }}
              />
            ) : (
              <Burst color={colors.primary} className="relative h-24 w-24 text-3xl">
                ★
              </Burst>
            )}
            <div className="min-w-0 flex-1 basis-56">
              <h3 className="text-xl font-black italic leading-tight" style={titleStyle}>
                {cert.title}
              </h3>
              <p className="mt-1 font-bold">
                {[cert.issuer, formatPeriod({ startDate: cert.issueDate })].filter(Boolean).join(', ')}
              </p>
              {cert.description && <p className="mt-1 leading-relaxed">{cert.description}</p>}
              <CertificateLink certificate={cert} />
            </div>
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
        fontFamily: `${typography.bodyFont}, "Trebuchet MS", system-ui, sans-serif`,
        ...halftone(tint(getContrastText(colors.background), 10), 18),
        '--ph-form-button': colors.primary,
        '--ph-form-button-text': getContrastText(colors.primary),
      }}
    >
      <div className="mx-auto max-w-6xl space-y-4 p-4 @2xl:p-8">
        {sections.map((key) => {
          if (key === 'about') return renderAbout();
          if (key === 'contact') {
            return (
              <section key="contact" className="border-4 p-5 @2xl:p-9" style={panel}>
                {contactSection}
              </section>
            );
          }
          return (
            <section key={key} className="pt-5">
              <h2
                className="relative z-10 mb-4 inline-block -rotate-2 border-4 px-5 py-2 text-3xl font-black uppercase italic leading-none @2xl:text-4xl"
                style={{
                  ...titleStyle,
                  backgroundColor: colors.primary,
                  color: getContrastText(colors.primary),
                  borderColor: INK,
                }}
              >
                {SECTION_LABELS[key]}
              </h2>
              <RevealOnScroll disabled={disableReveal}>{renderBody(key)}</RevealOnScroll>
            </section>
          );
        })}
      </div>
    </div>
  );
}
