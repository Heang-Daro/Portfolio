import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { GraduationCap, Loader2, Pencil, Plus, Trash2 } from 'lucide-react';
import { educationService } from '../services/portfolioBuilderService.js';
import { getApiErrorMessage } from '../services/api.js';
import { useToastStore } from '../stores/toastStore.js';

export function EducationManagerPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
  const { addToast } = useToastStore();

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { isSubmitting },
  } = useForm({
    defaultValues: {
      institution: '',
      degree: '',
      fieldOfStudy: '',
      startDate: '',
      endDate: '',
      isCurrent: false,
      description: '',
    },
  });

  const isCurrent = watch('isCurrent');

  async function loadItems() {
    try {
      const res = await educationService.list();
      setItems(res.items);
    } catch (err) {
      addToast({ type: 'error', message: getApiErrorMessage(err) });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadItems();
  }, []);

  function startEdit(item) {
    setEditingId(item._id);
    reset({
      institution: item.institution,
      degree: item.degree,
      fieldOfStudy: item.fieldOfStudy || '',
      startDate: item.startDate ? item.startDate.slice(0, 10) : '',
      endDate: item.endDate ? item.endDate.slice(0, 10) : '',
      isCurrent: Boolean(item.isCurrent),
      description: item.description || '',
    });
  }

  function resetForm() {
    setEditingId(null);
    reset({
      institution: '',
      degree: '',
      fieldOfStudy: '',
      startDate: '',
      endDate: '',
      isCurrent: false,
      description: '',
    });
  }

  async function onSubmit(values) {
    const payload = {
      ...values,
      endDate: values.isCurrent || !values.endDate ? null : values.endDate,
    };
    try {
      if (editingId) {
        const updated = await educationService.update(editingId, payload);
        setItems((prev) => prev.map((it) => (it._id === editingId ? updated : it)));
        addToast({ type: 'success', message: 'Education updated' });
      } else {
        const created = await educationService.create(payload);
        setItems((prev) => [created, ...prev]);
        addToast({ type: 'success', message: 'Education added' });
      }
      resetForm();
    } catch (err) {
      addToast({ type: 'error', message: getApiErrorMessage(err) });
    }
  }

  async function handleDelete(id) {
    try {
      await educationService.remove(id);
      setItems((prev) => prev.filter((it) => it._id !== id));
      addToast({ type: 'info', message: 'Education removed' });
    } catch (err) {
      addToast({ type: 'error', message: getApiErrorMessage(err) });
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Education</h1>
        <p className="text-sm text-slate-400">Add your degrees, certifications, and academic background.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 space-y-4">
        <h2 className="text-lg font-semibold text-white">
          {editingId ? 'Edit Education' : 'Add Education'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Institution *</label>
            <input
              {...register('institution', { required: true })}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              placeholder="University of California"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Degree *</label>
            <input
              {...register('degree', { required: true })}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              placeholder="B.S. Computer Science"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Field of Study</label>
            <input
              {...register('fieldOfStudy')}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              placeholder="Software Engineering"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Start Date *</label>
              <input
                type="date"
                {...register('startDate', { required: true })}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">End Date</label>
              <input
                type="date"
                disabled={isCurrent}
                {...register('endDate')}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white disabled:opacity-40"
              />
            </div>
          </div>
        </div>

        <label className="inline-flex items-center gap-2 text-sm text-slate-300">
          <input type="checkbox" {...register('isCurrent')} className="rounded border-slate-700" />
          I currently study here
        </label>

        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1">Description</label>
          <textarea
            rows={3}
            {...register('description')}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
          />
        </div>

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
            {editingId ? 'Save changes' : 'Add education'}
          </button>
        </div>
      </form>

      {loading ? (
        <div className="py-12 flex justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-indigo-500" />
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-800 p-10 text-center text-slate-400">
          <GraduationCap className="h-8 w-8 mx-auto mb-2 text-slate-500" />
          <p className="text-sm">No education entries yet. Add your first degree or program above.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item._id}
              className="rounded-xl border border-slate-800 bg-slate-900/50 p-5 flex items-start justify-between gap-4"
            >
              <div>
                <h3 className="font-semibold text-white">
                  {item.degree} {item.fieldOfStudy ? `in ${item.fieldOfStudy}` : ''}
                </h3>
                <p className="text-sm text-indigo-300">{item.institution}</p>
                <p className="text-xs text-slate-400 mt-1">
                  {item.startDate?.slice(0, 10)} — {item.isCurrent ? 'Present' : item.endDate?.slice(0, 10) || 'N/A'}
                </p>
                {item.description && <p className="text-sm text-slate-300 mt-2">{item.description}</p>}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => startEdit(item)}
                  className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
                  aria-label="Edit education"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item._id)}
                  className="p-2 rounded-lg text-rose-400 hover:text-rose-300 hover:bg-slate-800"
                  aria-label="Delete education"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
