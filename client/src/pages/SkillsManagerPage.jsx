import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Loader2, Plus, Trash2, Wrench } from 'lucide-react';
import { skillsService } from '../services/portfolioBuilderService.js';
import { getApiErrorMessage } from '../services/api.js';
import { useToastStore } from '../stores/toastStore.js';

export function SkillsManagerPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToastStore();

  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm({
    defaultValues: {
      name: '',
      category: 'Technical',
      proficiencyLevel: 'Advanced',
      yearsOfExperience: 2,
      displayOrder: 0,
    },
  });

  useEffect(() => {
    skillsService
      .list({ limit: 100 })
      .then((res) => setItems(res.items))
      .catch((err) => addToast({ type: 'error', message: getApiErrorMessage(err) }))
      .finally(() => setLoading(false));
  }, [addToast]);

  async function onSubmit(values) {
    try {
      const created = await skillsService.create(values);
      setItems((prev) => [...prev, created]);
      reset({ name: '', category: values.category, proficiencyLevel: 'Advanced', yearsOfExperience: 2, displayOrder: 0 });
      addToast({ type: 'success', message: 'Skill added' });
    } catch (err) {
      addToast({ type: 'error', message: getApiErrorMessage(err) });
    }
  }

  async function handleDelete(id) {
    try {
      await skillsService.remove(id);
      setItems((prev) => prev.filter((it) => it._id !== id));
      addToast({ type: 'info', message: 'Skill deleted' });
    } catch (err) {
      addToast({ type: 'error', message: getApiErrorMessage(err) });
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Skills</h1>
        <p className="text-sm text-slate-400">Organize your technical and professional capabilities.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Skill Name *</label>
            <input
              {...register('name', { required: true })}
              placeholder="TypeScript, Figma, Python..."
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Category</label>
            <input
              {...register('category')}
              placeholder="Frontend, Design..."
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Proficiency</label>
            <select
              {...register('proficiencyLevel')}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
              <option value="Expert">Expert</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Years</label>
            <input
              type="number"
              min="0"
              max="60"
              {...register('yearsOfExperience', { valueAsNumber: true })}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            />
          </div>
        </div>
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-sm font-medium text-white"
          >
            <Plus className="h-4 w-4" />
            Add skill
          </button>
        </div>
      </form>

      {loading ? (
        <div className="py-12 flex justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-indigo-500" />
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-800 p-10 text-center text-slate-400">
          <Wrench className="h-8 w-8 mx-auto mb-2 text-slate-500" />
          <p className="text-sm">No skills added yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {items.map((skill) => (
            <div
              key={skill._id}
              className="rounded-xl border border-slate-800 bg-slate-900/50 p-4 flex items-center justify-between gap-3"
            >
              <div>
                <p className="font-medium text-white">{skill.name}</p>
                <p className="text-xs text-slate-400">
                  {skill.category} · {skill.proficiencyLevel} ({skill.yearsOfExperience}y)
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleDelete(skill._id)}
                className="p-1.5 rounded-lg text-rose-400 hover:text-rose-300 hover:bg-slate-800"
                aria-label="Delete skill"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
