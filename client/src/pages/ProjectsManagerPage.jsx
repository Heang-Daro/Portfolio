import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Code2, ExternalLink, Eye, FileText, FolderKanban, Globe, Image, Loader2, Pencil, Plus, Sparkles, Star, Trash2 } from 'lucide-react';
import { GitHubIcon } from '../components/icons/SocialIcons.jsx';
import { projectsService } from '../services/portfolioBuilderService.js';
import { getApiErrorMessage } from '../services/api.js';
import { useToastStore } from '../stores/toastStore.js';
import { Badge, Button, Card, EmptyState, FormField, LoadingState, PageHeader } from '../components/ui/index.js';

export function ProjectsManagerPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const [fetchingPreview, setFetchingPreview] = useState(false);
  const [linkPreview, setLinkPreview] = useState(null);
  const { addToast } = useToastStore();

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { isSubmitting },
  } = useForm({
    defaultValues: {
      title: '',
      description: '',
      thumbnailUrl: '',
      technologiesText: '',
      githubUrl: '',
      liveDemoUrl: '',
      isFeatured: false,
      visibility: 'public',
    },
  });

  useEffect(() => {
    projectsService
      .list({ limit: 50 })
      .then((res) => setItems(res.items))
      .catch((err) => addToast({ type: 'error', message: getApiErrorMessage(err) }))
      .finally(() => setLoading(false));
  }, [addToast]);

  function startEdit(item) {
    setEditingId(item._id);
    setLinkPreview(null);
    reset({
      title: item.title,
      description: item.description,
      thumbnailUrl: item.thumbnailUrl || '',
      technologiesText: (item.technologies || []).join(', '),
      githubUrl: item.githubUrl || '',
      liveDemoUrl: item.liveDemoUrl || '',
      isFeatured: Boolean(item.isFeatured),
      visibility: item.visibility || 'public',
    });
  }

  function resetForm() {
    setEditingId(null);
    setLinkPreview(null);
    reset({
      title: '',
      description: '',
      thumbnailUrl: '',
      technologiesText: '',
      githubUrl: '',
      liveDemoUrl: '',
      isFeatured: false,
      visibility: 'public',
    });
  }

  const liveDemoUrlValue = watch('liveDemoUrl');
  const githubUrlValue = watch('githubUrl');
  const thumbnailUrlValue = watch('thumbnailUrl');

  async function handleFetchPreview(explicitUrl = '') {
    const targetUrl = (explicitUrl || liveDemoUrlValue || githubUrlValue || '').trim();
    if (!/^https?:\/\/.+/i.test(targetUrl)) {
      addToast({ type: 'error', message: 'Enter a valid Live Demo or GitHub URL first' });
      return;
    }

    setFetchingPreview(true);
    try {
      const preview = await projectsService.previewLink(targetUrl);
      setLinkPreview(preview);
      if (preview.imageUrl && !thumbnailUrlValue) {
        setValue('thumbnailUrl', preview.imageUrl);
      }
      if (preview.title && !watch('title')) {
        setValue('title', preview.title);
      }
      if (preview.description && !watch('description')) {
        setValue('description', preview.description);
      }
      addToast({
        type: preview.imageUrl ? 'success' : 'info',
        message: preview.imageUrl ? 'Thumbnail & preview fetched from URL' : 'Fetched link info (no og:image found)',
      });
    } catch (err) {
      addToast({ type: 'error', message: getApiErrorMessage(err, 'Could not fetch link preview') });
    } finally {
      setFetchingPreview(false);
    }
  }

  async function onSubmit(values) {
    const technologies = values.technologiesText
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);

    const payload = {
      title: values.title,
      description: values.description,
      thumbnailUrl: values.thumbnailUrl,
      technologies,
      githubUrl: values.githubUrl,
      liveDemoUrl: values.liveDemoUrl,
      isFeatured: values.isFeatured,
      visibility: values.visibility,
    };

    try {
      if (editingId) {
        const updated = await projectsService.update(editingId, payload);
        setItems((prev) => prev.map((it) => (it._id === editingId ? updated : it)));
        addToast({ type: 'success', message: 'Project updated' });
      } else {
        const created = await projectsService.create(payload);
        setItems((prev) => [created, ...prev]);
        addToast({ type: 'success', message: 'Project created' });
      }
      resetForm();
    } catch (err) {
      addToast({ type: 'error', message: getApiErrorMessage(err) });
    }
  }

  async function handleDelete(id) {
    try {
      await projectsService.remove(id);
      setItems((prev) => prev.filter((it) => it._id !== id));
      addToast({ type: 'info', message: 'Project deleted' });
    } catch (err) {
      addToast({ type: 'error', message: getApiErrorMessage(err) });
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Projects"
        description="Showcase your personal and professional work with auto-fetched link previews."
      />

      <Card>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <h2 className="text-lg font-semibold text-white">
            {editingId ? 'Edit Project' : 'Add Project'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="Project Title" icon={FolderKanban} required>
              <input {...register('title', { required: true })} className="ph-input" />
            </FormField>
            <FormField label="Visibility" icon={Eye}>
              <select {...register('visibility')} className="ph-input">
                <option value="public">Public</option>
                <option value="unlisted">Unlisted</option>
                <option value="private">Private</option>
              </select>
            </FormField>
            <FormField label="GitHub URL" icon={GitHubIcon}>
              <input {...register('githubUrl')} placeholder="https://github.com/..." className="ph-input" />
            </FormField>
            <FormField label="Live Demo URL" icon={Globe}>
              <div className="flex gap-2">
                <input
                  {...register('liveDemoUrl')}
                  onBlur={(e) => {
                    if (e.target.value && !thumbnailUrlValue) {
                      handleFetchPreview(e.target.value);
                    }
                  }}
                  placeholder="https://..."
                  className="ph-input flex-1"
                />
                <Button
                  variant="secondary"
                  size="sm"
                  disabled={fetchingPreview}
                  onClick={() => handleFetchPreview()}
                  title="Fetch thumbnail & metadata from URL"
                >
                  {fetchingPreview ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
                  Preview
                </Button>
              </div>
            </FormField>
            <FormField label="Thumbnail URL (auto-filled from Preview)" icon={Image}>
              <input {...register('thumbnailUrl')} placeholder="https://..." className="ph-input" />
            </FormField>
            <FormField label="Technologies (comma-separated)" icon={Code2}>
              <input {...register('technologiesText')} placeholder="React, Node.js, MongoDB" className="ph-input" />
            </FormField>
          </div>

          <FormField label="Description" icon={FileText} required>
            <textarea rows={3} {...register('description', { required: true })} className="ph-input" />
          </FormField>

          {(linkPreview || thumbnailUrlValue) && (
            <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4 flex flex-col sm:flex-row gap-4 items-start">
              {thumbnailUrlValue && (
                <img
                  src={thumbnailUrlValue}
                  alt="Project thumbnail preview"
                  className="w-full sm:w-40 aspect-video object-cover rounded-lg border border-slate-800 shrink-0"
                />
              )}
              <div className="text-xs space-y-1 min-w-0">
                <div className="flex items-center gap-1.5 text-indigo-400 font-medium">
                  <Globe className="h-3.5 w-3.5" />
                  <span>{linkPreview?.siteName || 'URL Preview'}</span>
                </div>
                {linkPreview?.title && <p className="text-sm font-semibold text-white truncate">{linkPreview.title}</p>}
                {linkPreview?.description && <p className="text-slate-400 line-clamp-2">{linkPreview.description}</p>}
              </div>
            </div>
          )}

          <label className="inline-flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
            <input type="checkbox" {...register('isFeatured')} className="rounded border-slate-700 accent-indigo-500" />
            Feature this project on portfolio
          </label>

          <div className="flex items-center gap-3 justify-end">
            {editingId && (
              <Button variant="secondary" onClick={resetForm}>
                Cancel
              </Button>
            )}
            <Button type="submit" loading={isSubmitting}>
              <Plus className="h-4 w-4" />
              {editingId ? 'Save project' : 'Create project'}
            </Button>
          </div>
        </form>
      </Card>

      {loading ? (
        <LoadingState label="Loading projects..." />
      ) : items.length === 0 ? (
        <EmptyState
          icon={FolderKanban}
          title="No projects created yet"
          description="Add your first project above to highlight your work."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((proj) => (
            <Card key={proj._id} padding="p-5" className="flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-white">{proj.title}</h3>
                    {proj.isFeatured && <Star className="h-4 w-4 text-amber-400 fill-amber-400" />}
                  </div>
                  <Badge className="capitalize">{proj.visibility}</Badge>
                </div>
                <p className="text-sm text-slate-300 mt-2 line-clamp-3">{proj.description}</p>
                {proj.technologies?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {proj.technologies.map((tech) => (
                      <Badge key={tech} variant="accent">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-800">
                <div className="flex items-center gap-3 text-xs text-slate-400">
                  {proj.liveDemoUrl && (
                    <a
                      href={proj.liveDemoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 hover:text-white"
                    >
                      Demo <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => startEdit(proj)}
                    className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
                    aria-label="Edit project"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(proj._id)}
                    className="p-2 rounded-lg text-rose-400 hover:text-rose-300 hover:bg-slate-800"
                    aria-label="Delete project"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
