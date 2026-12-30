import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Eye, Palette, Search } from 'lucide-react';
import { portfolioService } from '../services/portfolioService.js';
import { profileService } from '../services/profileService.js';
import {
  certificatesService,
  educationService,
  experienceService,
  projectsService,
  skillsService,
} from '../services/portfolioBuilderService.js';
import { getApiErrorMessage } from '../services/api.js';
import { useToastStore } from '../stores/toastStore.js';
import { TemplateThumbnail } from '../components/TemplateThumbnail.jsx';
import { ThemePreviewModal } from '../components/ThemePreviewModal.jsx';
import { ThemeCustomizerPanel } from '../components/ThemeCustomizerPanel.jsx';
import { Badge, Button, Card, EmptyState, LoadingState, PageHeader } from '../components/ui/index.js';

export function ThemesPage() {
  const [themes, setThemes] = useState([]);
  const [portfolio, setPortfolio] = useState(null);
  const [userContent, setUserContent] = useState(null);
  const [previewTheme, setPreviewTheme] = useState(null);
  const [previewDevice, setPreviewDevice] = useState('desktop');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const { addToast } = useToastStore();

  useEffect(() => {
    Promise.all([
      portfolioService.listThemes(),
      portfolioService.getMe(),
      profileService.getMe(),
      educationService.list({ limit: 50 }),
      experienceService.list({ limit: 50 }),
      skillsService.list({ limit: 100 }),
      certificatesService.list({ limit: 50 }),
      projectsService.list({ limit: 50 }),
    ])
      .then(([themeList, myPortfolio, profile, edu, exp, skills, certs, proj]) => {
        setThemes(themeList);
        setPortfolio(myPortfolio);
        setUserContent({
          profile,
          education: edu.items,
          experience: exp.items,
          skills: skills.items,
          certificates: certs.items,
          projects: proj.items.filter((p) => p.visibility !== 'private'),
        });
      })
      .catch((err) => addToast({ type: 'error', message: getApiErrorMessage(err) }))
      .finally(() => setLoading(false));
  }, [addToast]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(themes.map((t) => t.category || 'General')));
    return ['All', ...unique];
  }, [themes]);

  const filteredThemes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return themes.filter((theme) => {
      const catMatch = activeCategory === 'All' || (theme.category || 'General') === activeCategory;
      const textMatch =
        !q ||
        theme.name.toLowerCase().includes(q) ||
        theme.description.toLowerCase().includes(q) ||
        (theme.category || '').toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [themes, activeCategory, searchQuery]);

  const activeTheme = useMemo(
    () => themes.find((t) => t.slug === portfolio?.themeSlug) || null,
    [themes, portfolio?.themeSlug],
  );

  async function selectTheme(theme) {
    setSaving(true);
    try {
      const updated = await portfolioService.updateTheme({
        themeSlug: theme.slug,
        applyThemeDefaults: true,
      });
      setPortfolio(updated);
      setPreviewTheme(null);
      addToast({ type: 'success', message: `Applied "${theme.name}" template` });
    } catch (err) {
      addToast({ type: 'error', message: getApiErrorMessage(err) });
    } finally {
      setSaving(false);
    }
  }

  function updateColor(key, value) {
    setPortfolio((prev) => ({
      ...prev,
      themeSettings: {
        ...prev.themeSettings,
        colors: { ...prev.themeSettings.colors, [key]: value },
      },
    }));
  }

  function updateTypography(key, value) {
    setPortfolio((prev) => ({
      ...prev,
      themeSettings: {
        ...prev.themeSettings,
        typography: { ...prev.themeSettings.typography, [key]: value },
      },
    }));
  }

  function toggleSection(sectionKey) {
    setPortfolio((prev) => ({
      ...prev,
      themeSettings: {
        ...prev.themeSettings,
        sectionVisibility: {
          ...prev.themeSettings.sectionVisibility,
          [sectionKey]: !prev.themeSettings.sectionVisibility?.[sectionKey],
        },
      },
    }));
  }

  function moveSection(index, direction) {
    const order = [...(portfolio?.themeSettings?.sectionOrder || [])];
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= order.length) return;
    [order[index], order[targetIndex]] = [order[targetIndex], order[index]];
    setPortfolio((prev) => ({
      ...prev,
      themeSettings: { ...prev.themeSettings, sectionOrder: order },
    }));
  }

  function resetToThemeDefaults() {
    if (!activeTheme) return;
    setPortfolio((prev) => ({
      ...prev,
      themeSettings: {
        ...prev.themeSettings,
        colors: { ...activeTheme.defaultColors },
        typography: { ...activeTheme.defaultTypography },
      },
    }));
    addToast({ type: 'info', message: 'Loaded default colors and fonts. Click Save to apply.' });
  }

  async function saveCustomizations() {
    setSaving(true);
    try {
      const updated = await portfolioService.updateTheme({
        colors: portfolio.themeSettings.colors,
        typography: portfolio.themeSettings.typography,
        sectionOrder: portfolio.themeSettings.sectionOrder,
        sectionVisibility: portfolio.themeSettings.sectionVisibility,
      });
      setPortfolio(updated);
      addToast({ type: 'success', message: 'Theme customization saved' });
    } catch (err) {
      addToast({ type: 'error', message: getApiErrorMessage(err) });
    } finally {
      setSaving(false);
    }
  }

  if (loading || !portfolio) {
    return <LoadingState label="Loading portfolio templates..." />;
  }

  const previewPortfolioConfig = previewTheme
    ? {
        ...portfolio,
        themeSlug: previewTheme.slug,
        themeSettings: {
          ...portfolio.themeSettings,
          colors: previewTheme.defaultColors,
          typography: previewTheme.defaultTypography,
        },
      }
    : null;

  return (
    <div className="space-y-8">
      <PageHeader
        title="Themes & Customization"
        description="Explore distinct portfolio layouts. Switching templates never deletes or modifies your content."
        actions={
          <Link to="/dashboard/preview">
            <Button variant="secondary" size="sm">
              <Eye className="h-4 w-4" />
              Preview & Publish
            </Button>
          </Link>
        }
      />

      {activeTheme && (
        <Card padding="p-4 sm:p-5" className="flex flex-wrap items-center justify-between gap-4 border-indigo-500/35 bg-indigo-950/15">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="h-10 w-10 rounded-xl bg-indigo-600/20 border border-indigo-500/40 flex items-center justify-center text-indigo-300 shrink-0">
              <Palette className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-indigo-300 uppercase tracking-wider">Active Template</span>
                <Badge variant="accent">{activeTheme.category}</Badge>
              </div>
              <p className="font-semibold text-white truncate">{activeTheme.name}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setPreviewDevice('desktop');
                setPreviewTheme(activeTheme);
              }}
            >
              <Eye className="h-3.5 w-3.5" />
              Preview Active
            </Button>
          </div>
        </Card>
      )}

      {/* Discovery Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {categories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors border ${
                  active
                    ? 'bg-indigo-600 text-white border-indigo-500'
                    : 'bg-slate-900/80 text-slate-300 border-slate-800 hover:border-slate-600'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-64 shrink-0">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search templates..."
            className="ph-input pl-9"
            aria-label="Search templates"
          />
        </div>
      </div>

      {/* Template Grid */}
      {filteredThemes.length === 0 ? (
        <EmptyState
          icon={Palette}
          title="No matching templates"
          description="Try clearing your search or selecting another category."
          action={
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('All');
              }}
            >
              Clear filters
            </Button>
          }
        />
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredThemes.map((theme) => {
            const isSelected = portfolio.themeSlug === theme.slug;
            return (
              <div
                key={theme.slug}
                className={`group rounded-2xl border p-4 flex flex-col justify-between gap-4 transition-all ${
                  isSelected
                    ? 'border-indigo-500 bg-indigo-950/25 ring-1 ring-indigo-500/80'
                    : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                }`}
              >
                <div className="space-y-3.5">
                  <button
                    type="button"
                    onClick={() => {
                      setPreviewDevice('desktop');
                      setPreviewTheme(theme);
                    }}
                    className="block w-full text-left rounded-xl focus-visible:outline-2 focus-visible:outline-indigo-500"
                    aria-label={`Preview ${theme.name}`}
                  >
                    <TemplateThumbnail theme={theme} />
                  </button>

                  <div className="space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <h2 className="text-base font-semibold text-white">{theme.name}</h2>
                      {isSelected ? (
                        <Badge variant="accent">
                          <Check className="h-3 w-3" /> Active
                        </Badge>
                      ) : (
                        <Badge>{theme.category || 'General'}</Badge>
                      )}
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">{theme.description}</p>
                    <div className="flex items-center gap-1.5 pt-1">
                      {Object.values(theme.defaultColors || {}).map((hex, i) => (
                        <span
                          key={i}
                          className="h-3.5 w-3.5 rounded-full border border-white/20"
                          style={{ backgroundColor: hex }}
                          title={hex}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-3 border-t border-slate-800/80">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      setPreviewDevice('desktop');
                      setPreviewTheme(theme);
                    }}
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Preview
                  </Button>
                  <Button
                    size="sm"
                    className="flex-1"
                    disabled={saving || isSelected}
                    onClick={() => selectTheme(theme)}
                  >
                    {isSelected ? 'Selected' : 'Use template'}
                  </Button>
                </div>
              </div>
            );
          })}
        </section>
      )}

      <ThemeCustomizerPanel
        portfolio={portfolio}
        activeTheme={activeTheme}
        saving={saving}
        onColorChange={updateColor}
        onTypographyChange={updateTypography}
        onToggleSection={toggleSection}
        onMoveSection={moveSection}
        onResetDefaults={resetToThemeDefaults}
        onSave={saveCustomizations}
      />

      <ThemePreviewModal
        theme={previewTheme}
        portfolioConfig={previewPortfolioConfig}
        userContent={userContent}
        device={previewDevice}
        onDeviceChange={setPreviewDevice}
        onUseTemplate={selectTheme}
        onClose={() => setPreviewTheme(null)}
        saving={saving}
        isSelected={previewTheme?.slug === portfolio.themeSlug}
      />
    </div>
  );
}
