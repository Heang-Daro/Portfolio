import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { BarChart3, Clock, Folder, Plus, Trash2, Wrench } from 'lucide-react';
import { skillsService } from '../services/portfolioBuilderService.js';
import { getApiErrorMessage } from '../services/api.js';
import { useToastStore } from '../stores/toastStore.js';
import { Button, Card, EmptyState, FormField, LoadingState, PageHeader } from '../components/ui/index.js';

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
      <PageHeader
        title="Skills"
        description="Organize your technical and professional capabilities."
      />

      <Card>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <FormField label="Skill Name" icon={Wrench} required>
              <input {...register('name', { required: true })} placeholder="TypeScript, Figma, Python..." className="ph-input" />
            </FormField>
            <FormField label="Category" icon={Folder}>
              <input {...register('category')} placeholder="Frontend, Design..." className="ph-input" />
            </FormField>
            <FormField label="Proficiency" icon={BarChart3}>
              <select {...register('proficiencyLevel')} className="ph-input">
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
                <option value="Expert">Expert</option>
              </select>
            </FormField>
            <FormField label="Years" icon={Clock}>
              <input type="number" min="0" max="60" {...register('yearsOfExperience', { valueAsNumber: true })} className="ph-input" />
            </FormField>
          </div>
          <div className="flex justify-end">
            <Button type="submit" loading={isSubmitting}>
              <Plus className="h-4 w-4" />
              Add skill
            </Button>
          </div>
        </form>
      </Card>

      {loading ? (
        <LoadingState label="Loading skills..." />
      ) : items.length === 0 ? (
        <EmptyState
          icon={Wrench}
          title="No skills added yet"
          description="Add your programming languages, tools, frameworks, or soft skills above."
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {items.map((skill) => (
            <Card key={skill._id} padding="p-4" className="flex items-center justify-between gap-3">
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
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
