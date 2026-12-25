import { SOCIAL_META } from './layouts/layoutUtils.jsx';
import { MinimalLayout } from './layouts/MinimalLayout.jsx';
import { DeveloperTerminalLayout } from './layouts/DeveloperTerminalLayout.jsx';
import { BentoGridLayout } from './layouts/BentoGridLayout.jsx';
import { CreativeGalleryLayout } from './layouts/CreativeGalleryLayout.jsx';
import { ModernSidebarLayout } from './layouts/ModernSidebarLayout.jsx';
import { GlassLayout } from './layouts/GlassLayout.jsx';
import { NeoBrutalismLayout } from './layouts/NeoBrutalismLayout.jsx';
import { TimelineLayout } from './layouts/TimelineLayout.jsx';
import { SidebarLayout } from './layouts/SidebarLayout.jsx';
import { MagazineLayout } from './layouts/MagazineLayout.jsx';
import { DesktopOsLayout } from './layouts/DesktopOsLayout.jsx';
import { RpgQuestLayout } from './layouts/RpgQuestLayout.jsx';
import { StreamingLayout } from './layouts/StreamingLayout.jsx';
import { BlueprintLayout } from './layouts/BlueprintLayout.jsx';
import { AuroraOrbitLayout } from './layouts/AuroraOrbitLayout.jsx';

const LAYOUT_COMPONENTS = {
  minimal: MinimalLayout,
  developer: DeveloperTerminalLayout,
  'bento-grid': BentoGridLayout,
  creative: CreativeGalleryLayout,
  glass: GlassLayout,
  'neo-brutalism': NeoBrutalismLayout,
  timeline: TimelineLayout,
  sidebar: SidebarLayout,
  magazine: MagazineLayout,
  'desktop-os': DesktopOsLayout,
  'rpg-quest': RpgQuestLayout,
  streaming: StreamingLayout,
  blueprint: BlueprintLayout,
  'aurora-orbit': AuroraOrbitLayout,
  modern: ModernSidebarLayout,
};

export function PortfolioRenderer({
  profile,
  portfolio,
  education = [],
  experience = [],
  skills = [],
  projects = [],
  contactSection = null,
  onProjectClick = null,
  disableReveal = false,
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

  const shared = {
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
    sectionOrder,
    activeSocials: SOCIAL_META.filter((item) => profile?.socialLinks?.[item.key]),
    showAbout: visibility.about !== false,
    showExp: visibility.experience !== false && experience.length > 0,
    showEdu: visibility.education !== false && education.length > 0,
    showSkills: visibility.skills !== false && skills.length > 0,
    showProjects: visibility.projects !== false && projects.length > 0,
    showContact: visibility.contact !== false && Boolean(contactSection),
  };

  const LayoutComponent = LAYOUT_COMPONENTS[themeSlug] || ModernSidebarLayout;

  return (
    <div className="ph-portfolio-premium" data-theme={themeSlug}>
      <LayoutComponent {...shared} />
    </div>
  );
}
