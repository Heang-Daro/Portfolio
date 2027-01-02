import { RevealOnScroll, getContrastText, getInitials } from './layoutUtils.jsx';
import {
  CertificateLink,
  ProfileLinks,
  ProjectLinks,
  SECTION_LABELS,
  formatPeriod,
  getVisibleSections,
  nameSize,
  tint,
} from './layoutParts.jsx';

function VinylRecord({ colors }) {
  return (
    <svg viewBox="0 0 400 400" className="ph-vinyl-spin h-full w-full" aria-hidden="true">
      <circle cx="200" cy="200" r="198" fill="#141414" />
      {[184, 172, 160, 148, 136, 124, 112, 100].map((r) => (
        <circle key={r} cx="200" cy="200" r={r} fill="none" stroke="#3a3a3a" strokeWidth="1.5" />
      ))}
      <path d="M200 200 L120 20 A197 197 0 0 1 200 3 Z" fill="#ffffff" opacity="0.1" />
      <path d="M200 200 L280 380 A197 197 0 0 1 200 397 Z" fill="#ffffff" opacity="0.1" />
      <circle cx="200" cy="200" r="74" fill={colors.accent} />
      <path d="M126 200 A74 74 0 0 1 274 200 Z" fill={colors.primary} />
      <circle cx="200" cy="200" r="9" fill="#141414" />
    </svg>
  );
}

export function VinylSleeveLayout(props) {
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

  const headingFont = `${typography.headingFont}, "Arial Narrow", "Helvetica Neue", Arial, sans-serif`;
  const sections = getVisibleSections(props);
  const sides = sections.filter((key) => key !== 'about' && key !== 'contact');
  const rule = tint(colors.text, 28);
  const coverText = getContrastText(colors.primary);

  const renderAbout = () => (
    <header
      key="about"
      className="grid grid-cols-1 items-center gap-10 py-10 @3xl:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] @3xl:gap-14 @3xl:py-16"
    >
      <div className="relative mr-[38%] aspect-square max-w-md @3xl:max-w-none">
        <div className="absolute inset-y-[4%] left-[46%] aspect-square">
          <VinylRecord colors={colors} />
        </div>
        <div
          className="relative h-full w-full overflow-hidden shadow-[10px_12px_0_rgba(0,0,0,0.28)]"
          style={{ backgroundColor: colors.primary, color: coverText }}
        >
          <div
            className="absolute -bottom-[18%] -left-[14%] h-[78%] w-[78%] rounded-full"
            style={{ backgroundColor: colors.accent }}
          />
          {profile?.profilePhotoUrl ? (
            <img
              src={profile.profilePhotoUrl}
              alt={profile.fullName}
              className="absolute bottom-0 right-0 h-[76%] w-[76%] object-cover grayscale contrast-125"
            />
          ) : (
            <span
              className="absolute bottom-[4%] right-[6%] whitespace-nowrap text-[6rem] font-black leading-none @3xl:text-[11rem]"
              style={{ fontFamily: headingFont }}
            >
              {getInitials(profile?.fullName)}
            </span>
          )}
          <div className="absolute inset-x-0 top-0 flex h-[24%] items-center justify-between gap-4 px-[6%] text-sm font-bold">
            <span>@{profile?.username}</span>
            <span>Stereo</span>
          </div>
        </div>
      </div>

      <div className="min-w-0">
        <h1
          className={`font-black leading-[0.92] tracking-tight ${nameSize(profile?.fullName, 'text-5xl @3xl:text-7xl', 'text-3xl @3xl:text-5xl')}`}
          style={{ fontFamily: headingFont }}
        >
          {profile?.fullName || 'Your name'}
        </h1>
        {profile?.professionalTitle && (
          <p className="mt-5 text-xl font-bold @3xl:text-2xl" style={{ color: colors.accent }}>
            {profile.professionalTitle}
          </p>
        )}
        {profile?.bio && <p className="mt-4 max-w-xl text-lg leading-relaxed whitespace-pre-line">{profile.bio}</p>}
        <ProfileLinks profile={profile} activeSocials={activeSocials} className="mt-5" />
      </div>
    </header>
  );

  const renderBody = (key) => {
    if (key === 'projects') {
      return (
        <ol>
          {projects.map((proj, i) => (
            <li
              key={proj._id}
              className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-4 gap-y-4 border-t-2 py-6 @2xl:grid-cols-[3rem_minmax(0,1fr)_15rem] @2xl:gap-x-6"
              style={{ borderColor: rule }}
            >
              <span
                className="text-3xl font-black leading-none @2xl:text-4xl"
                style={{ color: colors.accent, fontFamily: headingFont }}
              >
                {i + 1}
              </span>
              <div className="min-w-0">
                <h3 className="text-2xl font-black leading-tight @2xl:text-3xl" style={{ fontFamily: headingFont }}>
                  {proj.title}
                </h3>
                <p className="mt-2 max-w-2xl leading-relaxed line-clamp-6">{proj.description}</p>
                {proj.technologies?.length > 0 && (
                  <p className="mt-3 text-sm opacity-80">{proj.technologies.join(', ')}</p>
                )}
                <ProjectLinks project={proj} onProjectClick={onProjectClick} className="mt-2" />
              </div>
              {proj.thumbnailUrl && (
                <img
                  src={proj.thumbnailUrl}
                  alt=""
                  className="col-start-2 aspect-video w-full object-cover @2xl:col-start-3 @2xl:aspect-square"
                />
              )}
            </li>
          ))}
        </ol>
      );
    }

    if (key === 'skills') {
      return (
        <ul className="grid grid-cols-1 gap-x-12 @2xl:grid-cols-2">
          {skills.map((skill) => (
            <li key={skill._id} className="flex items-baseline gap-3 py-2">
              <span className="min-w-0 text-lg font-bold">{skill.name}</span>
              <span className="min-w-4 flex-1 border-b-2 border-dotted" style={{ borderColor: rule }} aria-hidden="true" />
              <span className="shrink-0 text-sm opacity-80">{skill.proficiencyLevel}</span>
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
        <ol className={`grid grid-cols-1 gap-x-12 gap-y-8 ${entries.length > 1 ? '@2xl:grid-cols-2' : ''}`}>
          {entries.map((entry) => (
            <li key={entry._id} className="border-t-2 pt-4" style={{ borderColor: rule }}>
              <p className="text-sm font-bold" style={{ color: colors.accent }}>
                {formatPeriod(entry)}
              </p>
              <h3 className="mt-1 text-xl font-black leading-tight" style={{ fontFamily: headingFont }}>
                {entry.title}
              </h3>
              <p className="mt-1 font-semibold">{entry.place.filter(Boolean).join(', ')}</p>
              {entry.description && (
                <p className="mt-2 max-w-2xl leading-relaxed whitespace-pre-line">{entry.description}</p>
              )}
            </li>
          ))}
        </ol>
      );
    }

    // Certificates hang on the wall as framed records.
    return (
      <ul className="grid grid-cols-1 gap-6 @xl:grid-cols-2 @4xl:grid-cols-3">
        {certificates.map((cert) => (
          <li
            key={cert._id}
            className="border-[10px] p-5"
            style={{
              backgroundColor: colors.surface,
              color: getContrastText(colors.surface, colors.text),
              borderColor: '#141414',
            }}
          >
            {cert.imageUrl ? (
              <img src={cert.imageUrl} alt={cert.title} className="aspect-[4/3] w-full bg-white object-contain p-1" />
            ) : (
              <div className="mx-auto w-32">
                <VinylRecord colors={colors} />
              </div>
            )}
            <h3 className="mt-4 text-lg font-black leading-tight" style={{ fontFamily: headingFont }}>
              {cert.title}
            </h3>
            <p className="mt-1 text-sm font-semibold">
              {[cert.issuer, formatPeriod({ startDate: cert.issueDate })].filter(Boolean).join(', ')}
            </p>
            {cert.description && <p className="mt-2 text-sm leading-relaxed line-clamp-4">{cert.description}</p>}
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
        fontFamily: `${typography.bodyFont}, "Helvetica Neue", Arial, sans-serif`,
        '--ph-form-button': colors.accent,
        '--ph-form-button-text': getContrastText(colors.accent),
      }}
    >
      <div className="mx-auto max-w-6xl px-5 pb-16 @2xl:px-10">
        {sections.map((key) => {
          if (key === 'about') return renderAbout();
          if (key === 'contact') {
            return (
              <section
                key="contact"
                className="mt-12 p-6 @2xl:p-10"
                style={{ backgroundColor: colors.surface, color: getContrastText(colors.surface, colors.text) }}
              >
                {contactSection}
              </section>
            );
          }
          const side = String.fromCharCode(65 + sides.indexOf(key));
          return (
            <section key={key} className="py-9">
              <div className="mb-7 flex flex-wrap items-center gap-x-4 gap-y-2">
                <h2 className="text-4xl font-black leading-none tracking-tight @2xl:text-5xl" style={{ fontFamily: headingFont }}>
                  {SECTION_LABELS[key]}
                </h2>
                <span
                  className="rounded-full px-3 py-1 text-sm font-bold"
                  style={{ backgroundColor: colors.primary, color: coverText }}
                >
                  Side {side}
                </span>
              </div>
              <RevealOnScroll disabled={disableReveal}>{renderBody(key)}</RevealOnScroll>
            </section>
          );
        })}
      </div>
    </div>
  );
}
