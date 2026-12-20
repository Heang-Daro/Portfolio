import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Briefcase, Loader2, Pencil, Plus, Trash2 } from 'lucide-react';
import { experienceService } from '../services/portfolioBuilderService.js';
import { getApiErrorMessage } from '../services/api.js';
import { useToastStore } from '../stores/toastStore.js';

export function ExperienceManagerPage() {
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
      company: '',
      position: '',
      employmentType: 'Full-time',
      location: '',
      startDate: '',
      endDate: '',
      isCurrent: false,
      description: '',
    },
  });

  const isCurrent = watch('isCurrent');

  useEffect(() => {
    experienceService
      .list()
      .then((res) => setItems(res.items))
      .catch((err) => addToast({ type: 'error', message: getApiErrorMessage(err) }))
      .finally(() => setLoading(false));
  }, [addToast]);

  function startEdit(item) {
    setEditingId(item._id);
    reset({
      company: item.company,
      position: item.position,
      employmentType: item.employmentType || 'Full-time',
      location: item.location || '',
      startDate: item.startDate ? item.startDate.slice(0, 10) : '',
      endDate: item.endDate ? item.endDate.slice(0, 10) : '',
      isCurrent: Boolean(item.isCurrent),
      description: item.description || '',
    });
  }

  function resetForm() {
    setEditingId(null);
    reset({
      company: '',
      position: '',
      employmentType: 'Full-time',
      location: '',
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
        const updated = await experienceService.update(editingId, payload);
        setItems((prev) => prev.map((it) => (it._id === editingId ? updated : it)));
        addToast({ type: 'success', message: 'Experience updated' });
      } else {
        const created = await experienceService.create(payload);
        setItems((prev) => [created, ...prev]);
        addToast({ type: 'success', message: 'Experience added' });
      }
      resetForm();
    } catch (err) {
      addToast({ type: 'error', message: getApiErrorMessage(err) });
    }
  }

  async function handleDelete(id) {
    try {
      await experienceService.remove(id);
      setItems((prev) => prev.filter((it) => it._id !== id));
      addToast({ type: 'info', message: 'Experience removed' });
    } catch (err) {
      addToast({ type: 'error', message: getApiErrorMessage(err) });
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Work Experience</h1>
        <p className="text-sm text-slate-400">Highlight your roles, companies, and key accomplishments.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 space-y-4">
        <h2 className="text-lg font-semibold text-white">
          {editingId ? 'Edit Experience' : 'Add Experience'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Company *</label>
            <input
              {...register('company', { required: true })}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Position *</label>
            <input
              {...register('position', { required: true })}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Employment Type</label>
            <select
              {...register('employmentType')}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            >
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Contract">Contract</option>
              <option value="Freelance">Freelance</option>
              <option value="Internship">Internship</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Location</label>
            <input
              {...register('location')}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            />
          </div>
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

        <label className="inline-flex items-center gap-2 text-sm text-slate-300">
          <input type="checkbox" {...register('isCurrent')} className="rounded border-slate-700" />
          I currently work here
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
            {editingId ? 'Save changes' : 'Add experience'}
          </button>
        </div>
      </form>

      {loading ? (
        <div className="py-12 flex justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-indigo-500" />
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-800 p-10 text-center text-slate-400">
          <Briefcase className="h-8 w-8 mx-auto mb-2 text-slate-500" />
          <p className="text-sm">No work experience added yet.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item._id}
              className="rounded-xl border border-slate-800 bg-slate-900/50 p-5 flex items-start justify-between gap-4"
            >
              <div>
                <h3 className="font-semibold text-white">{item.position}</h3>
                <p className="text-sm text-indigo-300">
                  {item.company} · {item.employmentType}
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  {item.startDate?.slice(0, 10)} — {item.isCurrent ? 'Present' : item.endDate?.slice(0, 10) || 'N/A'}
                  {item.location ? ` · ${item.location}` : ''}
                </p>
                {item.description && <p className="text-sm text-slate-300 mt-2">{item.description}</p>}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => startEdit(item)}
                  className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
                  aria-label="Edit experience"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item._id)}
                  className="p-2 rounded-lg text-rose-400 hover:text-rose-300 hover:bg-slate-800"
                  aria-label="Delete experience"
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
