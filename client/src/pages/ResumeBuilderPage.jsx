import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { AlignLeft, Download, FileText, LayoutTemplate, Plus, Trash2 } from 'lucide-react';
import { resumeService } from '../services/resumeService.js';
import { getApiErrorMessage } from '../services/api.js';
import { useToastStore } from '../stores/toastStore.js';
import { Badge, Button, Card, EmptyState, FormField, LoadingState, PageHeader } from '../components/ui/index.js';

export function ResumeBuilderPage() {
  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [exportingId, setExportingId] = useState(null);
  const { addToast } = useToastStore();

  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm({
    defaultValues: {
      title: '',
      template: 'classic',
      summary: '',
    },
  });

  useEffect(() => {
    resumeService
      .list()
      .then(setResumes)
      .catch((err) => addToast({ type: 'error', message: getApiErrorMessage(err) }))
      .finally(() => setLoading(false));
  }, [addToast]);

  async function onSubmit(values) {
    try {
      const created = await resumeService.create(values);
      setResumes((prev) => [created, ...prev]);
      reset({ title: '', template: 'classic', summary: '' });
      addToast({ type: 'success', message: 'Resume created' });
    } catch (err) {
      addToast({ type: 'error', message: getApiErrorMessage(err) });
    }
  }

  async function handleExport(resume) {
    setExportingId(resume._id);
    try {
      await resumeService.exportPdf(resume._id, `${resume.title || 'resume'}.pdf`);
      addToast({ type: 'success', message: 'PDF downloaded' });
    } catch (err) {
      addToast({ type: 'error', message: getApiErrorMessage(err, 'PDF export failed') });
    } finally {
      setExportingId(null);
    }
  }

  async function handleDelete(id) {
    try {
      await resumeService.remove(id);
      setResumes((prev) => prev.filter((r) => r._id !== id));
      addToast({ type: 'info', message: 'Resume deleted' });
    } catch (err) {
      addToast({ type: 'error', message: getApiErrorMessage(err) });
    }
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Resume Builder"
        description="Create multiple tailored resumes from your portfolio data and export them as PDFs."
      />

      <Card>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Resume Title" icon={FileText} required>
              <input
                {...register('title', { required: true })}
                placeholder="e.g. Senior Backend Engineer CV"
                className="ph-input"
              />
            </FormField>
            <FormField label="Template" icon={LayoutTemplate}>
              <select {...register('template')} className="ph-input">
                <option value="classic">Classic</option>
                <option value="modern">Modern</option>
                <option value="minimal">Minimal</option>
                <option value="executive">Executive</option>
              </select>
            </FormField>
          </div>
          <FormField label="Professional Summary (optional override)" icon={AlignLeft}>
            <textarea
              rows={3}
              {...register('summary')}
              placeholder="Leave blank to use your profile bio..."
              className="ph-input"
            />
          </FormField>
          <div className="flex justify-end">
            <Button type="submit" loading={isSubmitting}>
              <Plus className="h-4 w-4" />
              Create resume
            </Button>
          </div>
        </form>
      </Card>

      {loading ? (
        <LoadingState label="Loading resumes..." />
      ) : resumes.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="No resumes created yet"
          description="Create a resume above to generate a downloadable PDF from your experience, education, skills, and projects."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {resumes.map((resume) => (
            <Card key={resume._id} padding="p-5" className="flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-semibold text-white">{resume.title}</h3>
                  <Badge className="capitalize">{resume.template}</Badge>
                </div>
                {resume.summary && <p className="text-sm text-slate-400 mt-2 line-clamp-2">{resume.summary}</p>}
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-slate-800">
                <Button
                  size="sm"
                  loading={exportingId === resume._id}
                  onClick={() => handleExport(resume)}
                >
                  <Download className="h-3.5 w-3.5" />
                  Download PDF
                </Button>
                <button
                  type="button"
                  onClick={() => handleDelete(resume._id)}
                  className="p-2 rounded-lg text-rose-400 hover:text-rose-300 hover:bg-slate-800"
                  aria-label="Delete resume"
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
