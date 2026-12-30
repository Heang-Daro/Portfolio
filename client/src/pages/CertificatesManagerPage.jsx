import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import {
  Award,
  Building2,
  Calendar,
  ExternalLink,
  FileText,
  Hash,
  Image,
  Pencil,
  Plus,
  Trash2,
  Upload,
} from 'lucide-react';
import { certificatesService } from '../services/portfolioBuilderService.js';
import { getApiErrorMessage } from '../services/api.js';
import { useToastStore } from '../stores/toastStore.js';
import { Button, Card, EmptyState, FormField, LoadingState, PageHeader } from '../components/ui/index.js';

function fileToCompressedDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = () => {
      const result = String(reader.result || '');
      if (file.size <= 450 * 1024) {
        resolve(result);
        return;
      }
      const img = new window.Image();
      img.onerror = () => reject(new Error('Invalid image file'));
      img.onload = () => {
        const maxWidth = 1200;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}

export function CertificatesManagerPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);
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
      issuer: '',
      issueDate: '',
      expirationDate: '',
      credentialId: '',
      credentialUrl: '',
      imageUrl: '',
      description: '',
    },
  });

  const imageUrlValue = watch('imageUrl');

  async function load() {
    try {
      const res = await certificatesService.list({ limit: 50 });
      setItems(res.items);
    } catch (err) {
      addToast({ type: 'error', message: getApiErrorMessage(err, 'Failed to load certificates') });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  function resetForm() {
    setEditingId(null);
    reset({
      title: '',
      issuer: '',
      issueDate: '',
      expirationDate: '',
      credentialId: '',
      credentialUrl: '',
      imageUrl: '',
      description: '',
    });
  }

  async function handleImageUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      addToast({ type: 'error', message: 'Image must be 5 MB or smaller' });
      event.target.value = '';
      return;
    }
    try {
      const dataUrl = await fileToCompressedDataUrl(file);
      setValue('imageUrl', dataUrl, { shouldDirty: true });
      addToast({ type: 'success', message: 'Certificate image loaded' });
    } catch (err) {
      addToast({ type: 'error', message: err.message || 'Could not load image' });
    } finally {
      event.target.value = '';
    }
  }

  async function onSubmit(values) {
    const payload = {
      ...values,
      expirationDate: values.expirationDate || null,
    };
    try {
      if (editingId) {
        const updated = await certificatesService.update(editingId, payload);
        setItems((prev) => prev.map((item) => (item._id === editingId ? updated : item)));
        addToast({ type: 'success', message: 'Certificate updated' });
      } else {
        const created = await certificatesService.create(payload);
        setItems((prev) => [created, ...prev]);
        addToast({ type: 'success', message: 'Certificate added' });
      }
      resetForm();
    } catch (err) {
      addToast({ type: 'error', message: getApiErrorMessage(err, 'Failed to save certificate') });
    }
  }

  function startEdit(item) {
    setEditingId(item._id);
    reset({
      title: item.title || '',
      issuer: item.issuer || '',
      issueDate: item.issueDate ? item.issueDate.slice(0, 10) : '',
      expirationDate: item.expirationDate ? item.expirationDate.slice(0, 10) : '',
      credentialId: item.credentialId || '',
      credentialUrl: item.credentialUrl || '',
      imageUrl: item.imageUrl || '',
      description: item.description || '',
    });
  }

  async function handleDelete(id) {
    try {
      await certificatesService.remove(id);
      setItems((prev) => prev.filter((item) => item._id !== id));
      if (editingId === id) resetForm();
      addToast({ type: 'info', message: 'Certificate removed' });
    } catch (err) {
      addToast({ type: 'error', message: getApiErrorMessage(err) });
    }
  }

  if (loading) return <LoadingState label="Loading certificates..." />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Certificates"
        description="Showcase earned certifications, courses, and professional credentials."
      />

      <Card>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <h2 className="text-lg font-semibold text-white">
            {editingId ? 'Edit Certificate' : 'Add Certificate'}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="Certificate Title" icon={Award} required>
              <input
                {...register('title', { required: true })}
                placeholder="AWS Certified Solutions Architect"
                className="ph-input"
              />
            </FormField>
            <FormField label="Issuing Organization" icon={Building2} required>
              <input
                {...register('issuer', { required: true })}
                placeholder="Amazon Web Services / Coursera / RUPP"
                className="ph-input"
              />
            </FormField>
            <FormField label="Issue Date" icon={Calendar} required>
              <input type="date" {...register('issueDate', { required: true })} className="ph-input" />
            </FormField>
            <FormField label="Expiration Date (optional)" icon={Calendar}>
              <input type="date" {...register('expirationDate')} className="ph-input" />
            </FormField>
            <FormField label="Credential ID (optional)" icon={Hash}>
              <input {...register('credentialId')} placeholder="e.g. CERT-2026-001" className="ph-input" />
            </FormField>
            <FormField label="Credential URL (optional)" icon={ExternalLink}>
              <input {...register('credentialUrl')} placeholder="https://..." className="ph-input" />
            </FormField>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-3 items-end">
            <FormField label="Certificate Image URL or Upload" icon={Image}>
              <input
                {...register('imageUrl')}
                placeholder="https://... (or upload image on the right)"
                className="ph-input"
              />
            </FormField>
            <label className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-medium text-white cursor-pointer">
              <Upload className="h-3.5 w-3.5" />
              Upload Image
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif"
                onChange={handleImageUpload}
                className="hidden"
              />
            </label>
          </div>

          {imageUrlValue && (
            <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3 flex items-center gap-4">
              <img
                src={imageUrlValue}
                alt="Certificate preview"
                className="h-20 w-28 rounded-lg object-cover border border-slate-700 bg-white"
              />
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => setValue('imageUrl', '', { shouldDirty: true })}
              >
                Remove image
              </Button>
            </div>
          )}

          <FormField label="Description (optional)" icon={FileText}>
            <textarea
              rows={2}
              {...register('description')}
              placeholder="Skills covered or key achievement..."
              className="ph-input"
            />
          </FormField>

          <div className="flex items-center gap-3 justify-end">
            {editingId && (
              <Button variant="secondary" onClick={resetForm}>
                Cancel
              </Button>
            )}
            <Button type="submit" loading={isSubmitting}>
              <Plus className="h-4 w-4" />
              {editingId ? 'Update certificate' : 'Add certificate'}
            </Button>
          </div>
        </form>
      </Card>

      {items.length === 0 ? (
        <EmptyState
          icon={Award}
          title="No certificates added yet"
          description="Add your course completions, scholarships, and professional certifications."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item) => (
            <Card key={item._id} className="overflow-hidden flex flex-col justify-between gap-4 p-0">
              <div>
                {item.imageUrl ? (
                  <div className="aspect-[4/3] bg-white p-2 border-b border-slate-800">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="h-full w-full object-contain rounded"
                    />
                  </div>
                ) : (
                  <div className="aspect-[4/3] bg-slate-950/80 border-b border-slate-800 flex items-center justify-center text-slate-600">
                    <Award className="h-12 w-12" />
                  </div>
                )}
                <div className="p-4 space-y-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-indigo-500/15 border border-indigo-500/30 px-2.5 py-0.5 text-xs font-medium text-indigo-300">
                    {item.issuer}
                  </span>
                  <h3 className="font-semibold text-white">{item.title}</h3>
                  {item.description && (
                    <p className="text-xs text-slate-400 line-clamp-2">{item.description}</p>
                  )}
                  <p className="text-xs text-slate-500">
                    Issued {item.issueDate ? new Date(item.issueDate).toLocaleDateString() : ''}
                    {item.credentialId ? ` · ID: ${item.credentialId}` : ''}
                  </p>
                </div>
              </div>

              <div className="px-4 py-3 border-t border-slate-800/80 flex items-center justify-between">
                <div>
                  {item.credentialUrl && (
                    <a
                      href={item.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-indigo-400 hover:text-indigo-300"
                    >
                      Verify <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => startEdit(item)}
                    className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
                    aria-label="Edit certificate"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item._id)}
                    className="p-2 rounded-lg text-rose-400 hover:text-rose-300 hover:bg-slate-800"
                    aria-label="Delete certificate"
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
