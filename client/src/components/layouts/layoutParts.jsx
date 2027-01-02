import { ArrowUpRight, Globe, Mail, MapPin, Phone } from 'lucide-react';
import { GitHubIcon } from '../icons/SocialIcons.jsx';

export const SECTION_LABELS = {
  about: 'About',
  experience: 'Experience',
  education: 'Education',
  skills: 'Skills',
  certificates: 'Certificates',
  projects: 'Projects',
  contact: 'Contact',
};

const SKILL_LEVELS = { Beginner: 1, Intermediate: 2, Advanced: 3, Expert: 4 };

export function getSkillLevel(skill) {
  return SKILL_LEVELS[skill?.proficiencyLevel] || 2;
}

// Mixes a theme color with transparency, whatever color the user picked.
export function tint(color, percent) {
  return `color-mix(in srgb, ${color} ${percent}%, transparent)`;
}

// Dates are stored as UTC midnight, so read them in UTC to avoid showing the previous year.
export function formatPeriod({ startDate, endDate, isCurrent }) {
  const year = (value) => {
    const date = value ? new Date(value) : null;
    return date && !Number.isNaN(date.getTime()) ? String(date.getUTCFullYear()) : '';
  };
  const start = year(startDate);
  const end = isCurrent ? 'Present' : year(endDate);
  if (!start || !end || start === end) return start || end;
  return `${start} – ${end}`;
}

// Names with a very long word drop a size so the word is not broken on narrow screens.
export function nameSize(name, regular, compact) {
  const longest = Math.max(0, ...String(name || '').split(/[\s-]+/).map((word) => word.length));
  return longest > 9 ? compact : regular;
}

export function getVisibleSections({
  sectionOrder,
  showAbout,
  showExp,
  showEdu,
  showSkills,
  showCerts,
  showProjects,
  showContact,
}) {
  const visible = {
    about: showAbout,
    experience: showExp,
    education: showEdu,
    skills: showSkills,
    certificates: showCerts,
    projects: showProjects,
    contact: showContact,
  };
  return sectionOrder.filter((key) => visible[key]);
}

export function ProfileLinks({ profile, activeSocials = [], className = '', linkClassName = '', linkStyle }) {
  const email = profile?.emailVisible !== false && profile?.publicEmail;
  const phone = profile?.phoneVisible !== false && profile?.phone;
  const items = [
    profile?.website && { key: 'website', label: 'Website', icon: Globe, href: profile.website, external: true },
    email && { key: 'email', label: email, icon: Mail, href: `mailto:${email}` },
    phone && { key: 'phone', label: phone, icon: Phone, href: `tel:${phone}` },
    ...activeSocials.map((s) => ({ ...s, href: profile.socialLinks[s.key], external: true })),
  ].filter(Boolean);

  if (items.length === 0 && !profile?.location) return null;

  return (
    <ul className={`flex flex-wrap items-center gap-x-5 gap-y-1 text-sm font-semibold ${className}`}>
      {profile?.location && (
        <li className="inline-flex items-center gap-1.5 py-1.5">
          <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
          {profile.location}
        </li>
      )}
      {items.map(({ key, label, icon: Icon, href, external }) => (
        <li key={key}>
          <a
            href={href}
            {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
            className={`inline-flex items-center gap-1.5 py-1.5 underline-offset-4 hover:underline ${linkClassName}`}
            style={linkStyle}
          >
            <Icon className="h-4 w-4 shrink-0" />
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export function ProjectLinks({ project, onProjectClick, className = '', style }) {
  if (!project.liveDemoUrl && !project.githubUrl) return null;
  const linkProps = {
    target: '_blank',
    rel: 'noreferrer',
    onClick: () => onProjectClick?.(project._id),
    className: 'inline-flex items-center gap-1 py-1.5 underline underline-offset-4 decoration-2',
  };
  return (
    <div className={`flex flex-wrap gap-x-5 text-sm font-bold ${className}`} style={style}>
      {project.liveDemoUrl && (
        <a href={project.liveDemoUrl} aria-label={`View ${project.title} live`} {...linkProps}>
          View live <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      )}
      {project.githubUrl && (
        <a href={project.githubUrl} aria-label={`${project.title} source code`} {...linkProps}>
          <GitHubIcon className="h-4 w-4" /> Source
        </a>
      )}
    </div>
  );
}

export function CertificateLink({ certificate, className = '', style }) {
  if (!certificate.credentialUrl) return null;
  return (
    <a
      href={certificate.credentialUrl}
      target="_blank"
      rel="noreferrer"
      aria-label={`Verify ${certificate.title}`}
      className={`inline-flex items-center gap-1 py-1.5 text-sm font-bold underline underline-offset-4 decoration-2 ${className}`}
      style={style}
    >
      Verify <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
    </a>
  );
}
