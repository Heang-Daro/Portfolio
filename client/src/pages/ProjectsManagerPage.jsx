import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { ExternalLink, FolderKanban, Loader2, Pencil, Plus, Star, Trash2 } from 'lucide-react';
import { projectsService } from '../services/portfolioBuilderService.js';
import { getApiErrorMessage } from '../services/api.js';
import { useToastStore } from '../stores/toastStore.js';

export function ProjectsManagerPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const { addToast } = useToastStore();

  const {
    register,
    handleSubmit,
    reset,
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
      <div>
        <h1 className="text-2xl font-bold text-white">Projects</h1>
        <p className="text-sm text-slate-400">Showcase your personal and professional work.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 space-y-4">
        <h2 className="text-lg font-semibold text-white">
          {editingId ? 'Edit Project' : 'Add Project'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Project Title *</label>
            <input
              {...register('title', { required: true })}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Visibility</label>
            <select
              {...register('visibility')}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            >
              <option value="public">Public</option>
              <option value="unlisted">Unlisted</option>
              <option value="private">Private</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">GitHub URL</label>
            <input
              {...register('githubUrl')}
              placeholder="https://github.com/..."
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Live Demo URL</label>
            <input
              {...register('liveDemoUrl')}
              placeholder="https://..."
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Thumbnail URL</label>
            <input
              {...register('thumbnailUrl')}
              placeholder="https://..."
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Technologies (comma-separated)</label>
            <input
              {...register('technologiesText')}
              placeholder="React, Node.js, MongoDB"
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1">Description *</label>
          <textarea
            rows={3}
            {...register('description', { required: true })}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
          />
        </div>

        <label className="inline-flex items-center gap-2 text-sm text-slate-300">
          <input type="checkbox" {...register('isFeatured')} className="rounded border-slate-700" />
          Feature this project on portfolio
        </label>

        <div className="flex items-center gap-3 justify-end">
          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="px-4 py-2 rounded-lg border border-slate-700 text-sm text-slate-300 hover:text-white"
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-sm font-medium text-white"
          >
            {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
            {editingId ? 'Save project' : 'Create project'}
          </button>
        </div>
      </form>

      {loading ? (
        <div className="py-12 flex justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-indigo-500" />
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-800 p-10 text-center text-slate-400">
          <FolderKanban className="h-8 w-8 mx-auto mb-2 text-slate-500" />
          <p className="text-sm">No projects created yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {items.map((proj) => (
            <div key={proj._id} className="rounded-xl border border-slate-800 bg-slate-900/50 p-5 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-white">{proj.title}</h3>
                    {proj.isFeatured && <Star className="h-4 w-4 text-amber-400 fill-amber-400" />}
                  </div>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 capitalize">
                    {proj.visibility}
                  </span>
                </div>
                <p className="text-sm text-slate-300 mt-2 line-clamp-3">{proj.description}</p>
                {proj.technologies?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {proj.technologies.map((tech) => (
                      <span key={tech} className="text-xs px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-300">
                        {tech}
                      </span>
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
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
