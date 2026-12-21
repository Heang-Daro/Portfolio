import { useEffect, useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import {
  AtSign,
  Briefcase,
  FileText,
  Globe,
  Image,
  Languages,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Plus,
  Save,
  Trash2,
  Upload,
  User,
} from 'lucide-react';
import { profileService } from '../services/profileService.js';
import { getApiErrorMessage } from '../services/api.js';
import { useAuthStore } from '../stores/authStore.js';
import { useToastStore } from '../stores/toastStore.js';
import { SOCIAL_META } from '../components/layouts/layoutUtils.jsx';
import { Button, Card, FormField, LoadingState, PageHeader } from '../components/ui/index.js';

export function ProfileEditorPage() {
  const [loading, setLoading] = useState(true);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const { setProfile } = useAuthStore();
  const { addToast } = useToastStore();

  const {
    register,
    control,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { isSubmitting },
  } = useForm({
    defaultValues: {
      fullName: '',
      username: '',
      profilePhotoUrl: '',
      professionalTitle: '',
      bio: '',
      location: '',
      publicEmail: '',
      emailVisible: false,
      phone: '',
      phoneVisible: false,
      website: '',
      isPublic: true,
      socialLinks: {
        github: '',
        linkedin: '',
        twitter: '',
        dribbble: '',
        behance: '',
        youtube: '',
        telegram: '',
        facebook: '',
        tiktok: '',
        inLove: '',
      },
      languages: [],
    },
  });

  const { fields, append, remove } = useFieldArray({ control, name: 'languages' });
  const photoPreviewUrl = watch('profilePhotoUrl');

  async function handlePhotoUpload(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      addToast({ type: 'error', message: 'Image must be 2 MB or smaller' });
      event.target.value = '';
      return;
    }

    setUploadingPhoto(true);
    try {
      const updated = await profileService.uploadPhoto(file);
      setValue('profilePhotoUrl', updated.profilePhotoUrl || '', { shouldDirty: false });
      setProfile(updated);
      addToast({ type: 'success', message: 'Profile photo uploaded' });
    } catch (err) {
      addToast({ type: 'error', message: getApiErrorMessage(err, 'Failed to upload photo') });
    } finally {
      setUploadingPhoto(false);
      event.target.value = '';
    }
  }

  useEffect(() => {
    let active = true;
    profileService
      .getMe()
      .then((profile) => {
        if (!active) return;
        reset({
          fullName: profile.fullName || '',
          username: profile.username || '',
          profilePhotoUrl: profile.profilePhotoUrl || '',
          professionalTitle: profile.professionalTitle || '',
          bio: profile.bio || '',
          location: profile.location || '',
          publicEmail: profile.publicEmail || '',
          emailVisible: Boolean(profile.emailVisible),
          phone: profile.phone || '',
          phoneVisible: Boolean(profile.phoneVisible),
          website: profile.website || '',
          isPublic: profile.isPublic !== false,
          socialLinks: {
            github: profile.socialLinks?.github || '',
            linkedin: profile.socialLinks?.linkedin || '',
            twitter: profile.socialLinks?.twitter || '',
            dribbble: profile.socialLinks?.dribbble || '',
            behance: profile.socialLinks?.behance || '',
            youtube: profile.socialLinks?.youtube || '',
            telegram: profile.socialLinks?.telegram || '',
            facebook: profile.socialLinks?.facebook || '',
            tiktok: profile.socialLinks?.tiktok || '',
            inLove: profile.socialLinks?.inLove || '',
          },
          languages: profile.languages || [],
        });
      })
      .catch((err) => {
        addToast({ type: 'error', message: getApiErrorMessage(err, 'Failed to load profile') });
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [reset, addToast]);

  async function onSubmit(values) {
    try {
      const updated = await profileService.updateMe(values);
      setProfile(updated);
      addToast({ type: 'success', message: 'Profile saved successfully' });
    } catch (err) {
      addToast({ type: 'error', message: getApiErrorMessage(err, 'Failed to save profile') });
    }
  }

  if (loading) {
    return <LoadingState label="Loading your profile..." />;
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Profile Settings"
        description="Manage your public identity, bio, social links, and contact visibility."
      />

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Card className="space-y-5">
          <h2 className="text-lg font-semibold text-white">Basic Information</h2>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pb-2">
            {photoPreviewUrl ? (
              <img
                src={photoPreviewUrl}
                alt="Profile preview"
                className="h-20 w-20 rounded-2xl object-cover border border-slate-700"
              />
            ) : (
              <div className="h-20 w-20 rounded-2xl border border-slate-700 bg-slate-950 flex items-center justify-center text-slate-500">
                <User className="h-8 w-8" />
              </div>
            )}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-xs font-medium text-white cursor-pointer">
                  {uploadingPhoto ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />}
                  {uploadingPhoto ? 'Uploading...' : 'Upload Image'}
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/gif"
                    onChange={handlePhotoUpload}
                    disabled={uploadingPhoto}
                    className="hidden"
                  />
                </label>
                {photoPreviewUrl && (
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => setValue('profilePhotoUrl', '', { shouldDirty: true })}
                  >
                    Remove
                  </Button>
                )}
              </div>
              <p className="text-xs text-slate-400">PNG, JPG, WebP, or GIF up to 2 MB.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <FormField label="Full Name" icon={User} required>
              <input {...register('fullName', { required: true })} className="ph-input" />
            </FormField>
            <FormField label="Username" icon={AtSign} required>
              <input {...register('username', { required: true })} className="ph-input" />
            </FormField>
            <FormField label="Professional Title" icon={Briefcase}>
              <input {...register('professionalTitle')} placeholder="e.g. Full-Stack Engineer" className="ph-input" />
            </FormField>
            <FormField label="Location" icon={MapPin}>
              <input {...register('location')} placeholder="e.g. Austin, TX" className="ph-input" />
            </FormField>
            <FormField label="Profile Photo URL (optional)" icon={Image}>
              <input {...register('profilePhotoUrl')} placeholder="https://... (or upload above)" className="ph-input" />
            </FormField>
            <FormField label="Website" icon={Globe}>
              <input {...register('website')} placeholder="https://..." className="ph-input" />
            </FormField>
          </div>

          <FormField label="Biography" icon={FileText}>
            <textarea
              rows={4}
              {...register('bio')}
              className="ph-input"
              placeholder="Tell visitors about your background and focus..."
            />
          </FormField>
        </Card>

        <Card className="space-y-4">
          <h2 className="text-lg font-semibold text-white">Contact & Privacy</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <FormField label="Public Email" icon={Mail}>
                <input type="email" {...register('publicEmail')} className="ph-input" />
              </FormField>
              <label className="mt-2 inline-flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
                <input type="checkbox" {...register('emailVisible')} className="rounded border-slate-700 accent-indigo-500" />
                Display email on public portfolio
              </label>
            </div>
            <div>
              <FormField label="Phone" icon={Phone}>
                <input {...register('phone')} className="ph-input" />
              </FormField>
              <label className="mt-2 inline-flex items-center gap-2 text-sm text-slate-300 cursor-pointer">
                <input type="checkbox" {...register('phoneVisible')} className="rounded border-slate-700 accent-indigo-500" />
                Display phone on public portfolio
              </label>
            </div>
          </div>
          <label className="inline-flex items-center gap-2 text-sm text-slate-200 pt-2 cursor-pointer">
            <input type="checkbox" {...register('isPublic')} className="rounded border-slate-700 accent-indigo-500" />
            Make profile discoverable when portfolio is published
          </label>
        </Card>

        <Card className="space-y-4">
          <h2 className="text-lg font-semibold text-white">Social Links</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { key: 'github', label: 'GitHub', placeholder: 'https://github.com/...' },
              { key: 'linkedin', label: 'LinkedIn', placeholder: 'https://linkedin.com/in/...' },
              { key: 'telegram', label: 'Telegram', placeholder: 'https://t.me/...' },
              { key: 'facebook', label: 'Facebook', placeholder: 'https://facebook.com/...' },
              { key: 'tiktok', label: 'TikTok', placeholder: 'https://tiktok.com/@...' },
              { key: 'inLove', label: 'In Love', placeholder: 'https://chat-in-love-front.vercel.app/...' },
              { key: 'youtube', label: 'YouTube', placeholder: 'https://youtube.com/...' },
              { key: 'twitter', label: 'Twitter', placeholder: 'https://twitter.com/...' },
              { key: 'dribbble', label: 'Dribbble', placeholder: 'https://dribbble.com/...' },
              { key: 'behance', label: 'Behance', placeholder: 'https://behance.net/...' },
            ].map((network) => {
              const Icon = SOCIAL_META.find((s) => s.key === network.key)?.icon;
              return (
                <div key={network.key} className="space-y-1.5">
                  <label htmlFor={`social-${network.key}`} className="flex items-center gap-2 text-sm font-medium text-slate-200">
                    {Icon && <Icon className="h-4 w-4 text-slate-300 shrink-0" />}
                    <span>{network.label}</span>
                  </label>
                  <input
                    id={`social-${network.key}`}
                    {...register(`socialLinks.${network.key}`)}
                    placeholder={network.placeholder}
                    className="ph-input"
                  />
                </div>
              );
            })}
          </div>
        </Card>

        <Card className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
              <Languages className="h-5 w-5 text-slate-300 shrink-0" />
              <span>Languages</span>
            </h2>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => append({ name: '', proficiency: 'Professional' })}
            >
              <Plus className="h-4 w-4" />
              Add language
            </Button>
          </div>
          {fields.length === 0 ? (
            <p className="text-sm text-slate-400">No languages added yet.</p>
          ) : (
            <div className="space-y-3">
              {fields.map((field, index) => (
                <div key={field.id} className="grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_11rem_auto] items-center gap-3">
                  <input
                    {...register(`languages.${index}.name`)}
                    placeholder="Language (e.g. English)"
                    className="ph-input min-w-0 col-span-2 sm:col-span-1"
                  />
                  <select {...register(`languages.${index}.proficiency`)} className="ph-input">
                    <option value="Native">Native</option>
                    <option value="Fluent">Fluent</option>
                    <option value="Professional">Professional</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Basic">Basic</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    className="p-2 rounded-lg text-rose-400 hover:text-rose-300 hover:bg-slate-800"
                    aria-label="Remove language"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </Card>

        <div className="flex justify-end">
          <Button type="submit" size="lg" loading={isSubmitting}>
            <Save className="h-4 w-4" />
            Save profile
          </Button>
        </div>
      </form>
    </div>
  );
}
