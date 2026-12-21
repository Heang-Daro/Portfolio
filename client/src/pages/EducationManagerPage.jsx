import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Award, BookOpen, Calendar, FileText, GraduationCap, Pencil, Plus, Trash2 } from 'lucide-react';
import { educationService } from '../services/portfolioBuilderService.js';
import { getApiErrorMessage } from '../services/api.js';
import { useToastStore } from '../stores/toastStore.js';
import { Button, Card, EmptyState, FormField, LoadingState, PageHeader } from '../components/ui/index.js';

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

  useEffect(() => {
    educationService
      .list()
      .then((res) => setItems(res.items))
      .catch((err) => addToast({ type: 'error', message: getApiErrorMessage(err) }))
      .finally(() => setLoading(false));
  }, [addToast]);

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
      <PageHeader
        title="Education"
        description="Add your degrees, certifications, and academic background."
      />

      <Card>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <h2 className="text-lg font-semibold text-white">
            {editingId ? 'Edit Education' : 'Add Education'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="Institution" icon={GraduationCap} required>
              <input {...register('institution', { required: true })} className="ph-input" placeholder="University of California" />
            </FormField>
            <FormField label="Degree" icon={Award} required>
              <input {...register('degree', { required: true })} className="ph-input" placeholder="B.S. Computer Science" />
            </FormField>
            <FormField label="Field of Study" icon={BookOpen}>
              <input {...register('fieldOfStudy')} className="ph-input" placeholder="Software Engineering" />
            </FormField>
            <div className="grid grid-cols-2 gap-3">
              <FormField label="Start Date" icon={Calendar} required>
                <input type="date" {...register('startDate', { required: true })} className="ph-input" />
              </FormField>
              <FormField label="End Date" icon={Calendar}>
                <input type="date" disabled={isCurrent} {...register('endDate')} className="ph-input" />
              </FormField>
            </div>
          </div>

          <label className="inline-flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
            <input type="checkbox" {...register('isCurrent')} className="rounded border-slate-700 accent-indigo-500" />
            I currently study here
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
              {editingId ? 'Save changes' : 'Add education'}
            </Button>
          </div>
        </form>
      </Card>

      {loading ? (
        <LoadingState label="Loading education history..." />
      ) : items.length === 0 ? (
        <EmptyState
          icon={GraduationCap}
          title="No education entries yet"
          description="Add your first degree, diploma, or academic program above."
        />
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <Card key={item._id} padding="p-5" className="flex items-start justify-between gap-4">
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
              <div className="flex items-center gap-1.5 shrink-0">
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
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
