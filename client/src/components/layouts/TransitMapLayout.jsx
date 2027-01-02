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

// Station positions along the main line of the hero map (viewBox 1120 x 260).
const LINE_START = 70;
const LINE_END = 1050;

function lineY(x) {
  if (x <= 360) return 180;
  if (x <= 460) return 180 - (x - 360);
  if (x <= 700) return 80;
  if (x <= 780) return 80 + (x - 700);
  return 160;
}

function NetworkMap({ stops, colors, onSelect }) {
  const step = stops.length > 1 ? (LINE_END - LINE_START) / (stops.length - 1) : 0;
  return (
    <svg viewBox="0 0 1120 260" className="hidden @3xl:block w-full" role="group" aria-label="Section map">
      <g fill="none" strokeWidth="12" strokeLinejoin="round" strokeLinecap="round">
        <path d="M-20 60 H230 L400 230 H1140" stroke={tint(colors.text, 16)} />
        <path d="M-20 232 H560 L760 32 H1140" stroke={colors.accent} />
        <path d="M-20 180 H360 L460 80 H700 L780 160 H1140" stroke={colors.primary} strokeWidth="16" />
      </g>
      {stops.map((key, i) => {
        const x = stops.length > 1 ? LINE_START + i * step : 560;
        const y = lineY(x);
        return (
          <a
            key={key}
            href={`#transit-${key}`}
            onClick={(e) => onSelect(e, key)}
            className="group/stop"
            aria-label={`Go to ${SECTION_LABELS[key]}`}
          >
            <rect x={x - 62} y={y - 48} width="124" height="68" fill="transparent" />
            <circle cx={x} cy={y} r="14" fill={colors.background} stroke={colors.text} strokeWidth="6" />
            <text
              x={x}
              y={y - 28}
              textAnchor="middle"
              fontSize="19"
              fontWeight="700"
              fill={colors.text}
              stroke={colors.background}
              strokeWidth="6"
              paintOrder="stroke"
              className="group-hover/stop:underline"
            >
              {SECTION_LABELS[key]}
            </text>
          </a>
        );
      })}
    </svg>
  );
}

function Stop({ color, colors, title, meta, here = false, children }) {
  return (
    <li className="relative pb-8 last:pb-0">
      <span
        className="absolute -left-10 @2xl:-left-14 top-1.5 h-4 w-4 -translate-x-1/2 rounded-full border-4"
        style={{ backgroundColor: here ? color : colors.background, borderColor: here ? colors.text : color }}
        aria-hidden="true"
      />
      <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <h3 className="text-lg @2xl:text-xl font-bold leading-tight">{title}</h3>
        {here && (
          <span
            className="rounded px-2 py-0.5 text-xs font-bold"
            style={{ backgroundColor: colors.text, color: getContrastText(colors.text) }}
          >
            Current stop
          </span>
        )}
      </div>
      {meta && <p className="mt-0.5 text-sm font-medium opacity-75">{meta}</p>}
      {children}
    </li>
  );
}

export function TransitMapLayout(props) {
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

  const headingFont = `${typography.headingFont}, "Helvetica Neue", Arial, sans-serif`;
  const sections = getVisibleSections(props);
  const stops = sections.filter((key) => key !== 'about');
  const signText = getContrastText(colors.text);
  const lineColors = [colors.primary, colors.accent, colors.text];

  // Scrolls inside this copy of the layout, because previews can show several at once.
  const goToSection = (event, key) => {
    const target = event.currentTarget.closest('[data-transit-root]')?.querySelector(`[data-section="${key}"]`);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ block: 'start' });
  };

  const joinMeta = (...parts) => parts.filter(Boolean).join(' · ');

  const renderBody = (key, color) => {
    if (key === 'experience') {
      return (
        <ol>
          {experience.map((exp) => (
            <Stop
              key={exp._id}
              color={color}
              colors={colors}
              title={exp.position}
              meta={joinMeta(exp.company, exp.location, formatPeriod(exp))}
              here={exp.isCurrent}
            >
              {exp.description && <p className="mt-2 max-w-2xl leading-relaxed whitespace-pre-line">{exp.description}</p>}
            </Stop>
          ))}
        </ol>
      );
    }

    if (key === 'education') {
      return (
        <ol>
          {education.map((edu) => (
            <Stop
              key={edu._id}
              color={color}
              colors={colors}
              title={joinMeta(edu.degree, edu.fieldOfStudy)}
              meta={joinMeta(edu.institution, formatPeriod(edu))}
              here={edu.isCurrent}
            >
              {edu.description && <p className="mt-2 max-w-2xl leading-relaxed whitespace-pre-line">{edu.description}</p>}
            </Stop>
          ))}
        </ol>
      );
    }

    if (key === 'skills') {
      return (
        <ul className="grid grid-cols-1 @xl:grid-cols-2 gap-x-10">
          {skills.map((skill) => {
            const level = getSkillLevel(skill);
            return (
              <li
                key={skill._id}
                className="flex items-center justify-between gap-4 border-b-2 py-3"
                style={{ borderColor: tint(colors.text, 14) }}
              >
                <span className="min-w-0 font-bold">{skill.name}</span>
                <span
                  className="relative flex shrink-0 items-center gap-3"
                  role="img"
                  aria-label={skill.proficiencyLevel || 'Intermediate'}
                >
                  <span
                    className="absolute inset-x-1 top-1/2 h-1 -translate-y-1/2"
                    style={{ backgroundColor: tint(colors.text, 22) }}
                  />
                  {[1, 2, 3, 4].map((n) => (
                    <span
                      key={n}
                      className="relative h-3.5 w-3.5 rounded-full border-[3px]"
                      style={{
                        borderColor: n <= level ? color : `color-mix(in srgb, ${colors.text} 30%, ${colors.background})`,
                        backgroundColor: n <= level ? color : colors.background,
                      }}
                    />
                  ))}
                </span>
              </li>
            );
          })}
        </ul>
      );
    }

    if (key === 'projects') {
      return (
        <div className="grid grid-cols-1 @2xl:grid-cols-2 gap-6">
          {projects.map((proj, i) => (
            <article
              key={proj._id}
              className={`flex flex-col overflow-hidden rounded-lg ${
                i === 0 && projects.length % 2 === 1 ? '@2xl:col-span-2 @2xl:flex-row' : ''
              }`}
              style={{ backgroundColor: colors.surface, color: getContrastText(colors.surface, colors.text) }}
            >
              {proj.thumbnailUrl && (
                <img
                  src={proj.thumbnailUrl}
                  alt=""
                  className={`aspect-video w-full object-cover ${
                    i === 0 && projects.length % 2 === 1 ? '@2xl:w-3/5' : ''
                  }`}
                />
              )}
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-xl font-bold leading-tight" style={{ fontFamily: headingFont }}>
                  {proj.title}
                </h3>
                <p className="mt-2 leading-relaxed line-clamp-6">{proj.description}</p>
                {proj.technologies?.length > 0 && (
                  <p className="mt-3 text-sm font-medium opacity-75">{proj.technologies.join(' · ')}</p>
                )}
                <ProjectLinks project={proj} onProjectClick={onProjectClick} className="mt-auto pt-3" />
              </div>
            </article>
          ))}
        </div>
      );
    }

    if (key === 'certificates') {
      return (
        <ol>
          {certificates.map((cert) => (
            <Stop
              key={cert._id}
              color={color}
              colors={colors}
              title={cert.title}
              meta={joinMeta(cert.issuer, formatPeriod({ startDate: cert.issueDate }))}
            >
              <div className="mt-2 flex flex-wrap items-start gap-5">
                {cert.imageUrl && (
                  <img src={cert.imageUrl} alt={cert.title} className="w-44 rounded bg-white object-contain p-1" />
                )}
                <div className="min-w-0 flex-1 basis-56">
                  {cert.description && <p className="max-w-2xl leading-relaxed">{cert.description}</p>}
                  <CertificateLink certificate={cert} />
                </div>
              </div>
            </Stop>
          ))}
        </ol>
      );
    }

    return contactSection;
  };

  const renderAbout = () => (
    <header key="about" data-section="about" className="relative">
      <div style={{ backgroundColor: colors.text, color: signText }}>
        <div className="mx-auto flex max-w-6xl flex-col gap-7 px-5 py-10 @2xl:flex-row @2xl:items-center @2xl:gap-10 @2xl:px-10 @2xl:py-14">
          <div
            className="flex h-32 w-32 shrink-0 items-center justify-center overflow-hidden rounded-full border-[10px] text-4xl font-bold @2xl:h-44 @2xl:w-44 @2xl:border-[14px]"
            style={{ borderColor: colors.primary, backgroundColor: signText, color: getContrastText(signText) }}
          >
            {profile?.profilePhotoUrl ? (
              <img src={profile.profilePhotoUrl} alt={profile.fullName} className="h-full w-full object-cover" />
            ) : (
              getInitials(profile?.fullName)
            )}
          </div>
          <div className="min-w-0">
            <h1
              className={`font-bold leading-[1.02] tracking-tight ${nameSize(profile?.fullName, 'text-4xl @2xl:text-6xl', 'text-3xl @2xl:text-5xl')}`}
              style={{ fontFamily: headingFont }}
            >
              {profile?.fullName || 'Your name'}
            </h1>
            {profile?.professionalTitle && (
              <p className="mt-3 text-lg font-semibold @2xl:text-2xl">{profile.professionalTitle}</p>
            )}
            {profile?.bio && <p className="mt-4 max-w-2xl leading-relaxed whitespace-pre-line">{profile.bio}</p>}
            <ProfileLinks profile={profile} activeSocials={activeSocials} className="mt-4" />
          </div>
        </div>
      </div>
      {stops.length > 1 && (
        <div className="mx-auto max-w-6xl px-10 @3xl:pt-8">
          <NetworkMap stops={stops} colors={colors} onSelect={goToSection} />
        </div>
      )}
    </header>
  );

  return (
    <div
      data-transit-root
      className="ph-form-tokens @container min-h-full pb-16"
      style={{
        backgroundColor: colors.background,
        color: colors.text,
        fontFamily: `${typography.bodyFont}, "Helvetica Neue", Arial, sans-serif`,
        '--ph-form-button': colors.primary,
        '--ph-form-button-text': getContrastText(colors.primary),
      }}
    >
      {sections.map((key) => {
        if (key === 'about') return renderAbout();
        const index = stops.indexOf(key);
        const color = lineColors[index % lineColors.length];
        return (
          <section key={key} id={`transit-${key}`} data-section={key} className="mx-auto max-w-6xl px-5 @2xl:px-10">
            <div className="relative pl-10 pt-10 pb-4 @2xl:pl-14">
              <span
                className="absolute bottom-0 left-0 w-2.5 -translate-x-1/2 translate-y-10"
                style={{ backgroundColor: color, top: '1rem' }}
                aria-hidden="true"
              />
              {key !== 'contact' && (
                <h2
                  className="relative mb-7 text-3xl font-bold leading-tight tracking-tight @2xl:text-4xl"
                  style={{ fontFamily: headingFont }}
                >
                  <span
                    className="absolute -left-10 top-1/2 h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border-[7px] @2xl:-left-14"
                    style={{ backgroundColor: colors.background, borderColor: colors.text }}
                    aria-hidden="true"
                  />
                  {SECTION_LABELS[key]}
                </h2>
              )}
              {key === 'contact' && (
                <span
                  className="absolute left-0 top-10 h-9 w-9 -translate-x-1/2 rounded-full border-[7px]"
                  style={{ backgroundColor: colors.background, borderColor: colors.text }}
                  aria-hidden="true"
                />
              )}
              <RevealOnScroll disabled={disableReveal}>{renderBody(key, color)}</RevealOnScroll>
            </div>
          </section>
        );
      })}
    </div>
  );
}
