import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Download, FileText, Loader2, Plus, Trash2 } from 'lucide-react';
import { resumeService } from '../services/resumeService.js';
import { getApiErrorMessage } from '../services/api.js';
import { useToastStore } from '../stores/toastStore.js';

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
      <div>
        <h1 className="text-2xl font-bold text-white">Resume Builder</h1>
        <p className="text-sm text-slate-400">
          Create multiple tailored resumes from your portfolio data and export them as PDFs.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Resume Title *</label>
            <input
              {...register('title', { required: true })}
              placeholder="e.g. Senior Backend Engineer CV"
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Template</label>
            <select
              {...register('template')}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
            >
              <option value="classic">Classic</option>
              <option value="modern">Modern</option>
              <option value="minimal">Minimal</option>
              <option value="executive">Executive</option>
            </select>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-300 mb-1">Professional Summary (optional override)</label>
          <textarea
            rows={3}
            {...register('summary')}
            placeholder="Leave blank to use your profile bio..."
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
          />
        </div>
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-sm font-medium text-white"
          >
            {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
            Create resume
          </button>
        </div>
      </form>

      {loading ? (
        <div className="py-12 flex justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-indigo-500" />
        </div>
      ) : resumes.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-800 p-10 text-center text-slate-400">
          <FileText className="h-8 w-8 mx-auto mb-2 text-slate-500" />
          <p className="text-sm">No resumes created yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {resumes.map((resume) => (
            <div key={resume._id} className="rounded-xl border border-slate-800 bg-slate-900/50 p-5 flex flex-col justify-between gap-4">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-semibold text-white">{resume.title}</h3>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 capitalize">
                    {resume.template}
                  </span>
                </div>
                {resume.summary && <p className="text-sm text-slate-400 mt-2 line-clamp-2">{resume.summary}</p>}
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-slate-800">
                <button
                  type="button"
                  disabled={exportingId === resume._id}
                  onClick={() => handleExport(resume)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs font-medium text-white"
                >
                  {exportingId === resume._id ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Download className="h-3.5 w-3.5" />
                  )}
                  Download PDF
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(resume._id)}
                  className="p-2 rounded-lg text-rose-400 hover:text-rose-300 hover:bg-slate-800"
                  aria-label="Delete resume"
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
