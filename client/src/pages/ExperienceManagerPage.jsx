import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Briefcase, Building2, Calendar, Clock, FileText, MapPin, Pencil, Plus, Trash2 } from 'lucide-react';
import { experienceService } from '../services/portfolioBuilderService.js';
import { getApiErrorMessage } from '../services/api.js';
import { useToastStore } from '../stores/toastStore.js';
import { Button, Card, EmptyState, FormField, LoadingState, PageHeader } from '../components/ui/index.js';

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
      <PageHeader
        title="Work Experience"
        description="Highlight your roles, companies, and key accomplishments."
      />

      <Card>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <h2 className="text-lg font-semibold text-white">
            {editingId ? 'Edit Experience' : 'Add Experience'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="Company" icon={Building2} required>
              <input {...register('company', { required: true })} className="ph-input" />
            </FormField>
            <FormField label="Position" icon={Briefcase} required>
              <input {...register('position', { required: true })} className="ph-input" />
            </FormField>
            <FormField label="Employment Type" icon={Clock}>
              <select {...register('employmentType')} className="ph-input">
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Freelance">Freelance</option>
                <option value="Internship">Internship</option>
                <option value="Other">Other</option>
              </select>
            </FormField>
            <FormField label="Location" icon={MapPin}>
              <input {...register('location')} className="ph-input" />
            </FormField>
            <FormField label="Start Date" icon={Calendar} required>
              <input type="date" {...register('startDate', { required: true })} className="ph-input" />
            </FormField>
            <FormField label="End Date" icon={Calendar}>
              <input type="date" disabled={isCurrent} {...register('endDate')} className="ph-input" />
            </FormField>
          </div>

          <label className="inline-flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
            <input type="checkbox" {...register('isCurrent')} className="rounded border-slate-700 accent-indigo-500" />
            I currently work here
          </label>

          <FormField label="Description" icon={FileText}>
            <textarea rows={3} {...register('description')} className="ph-input" />
          </FormField>

          <div className="flex items-center gap-3 justify-end">
            {editingId && (
              <Button variant="secondary" onClick={resetForm}>
                Cancel
              </Button>
            )}
            <Button type="submit" loading={isSubmitting}>
              <Plus className="h-4 w-4" />
              {editingId ? 'Save changes' : 'Add experience'}
            </Button>
          </div>
        </form>
      </Card>

      {loading ? (
        <LoadingState label="Loading work experience..." />
      ) : items.length === 0 ? (
        <EmptyState
          icon={Briefcase}
          title="No work experience added yet"
          description="Add your roles, internships, or freelance engagements above."
        />
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <Card key={item._id} padding="p-5" className="flex items-start justify-between gap-4">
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
              <div className="flex items-center gap-1.5 shrink-0">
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
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
