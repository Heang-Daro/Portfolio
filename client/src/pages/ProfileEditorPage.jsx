import { useEffect, useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { Loader2, Plus, Trash2, Save, Upload, User } from 'lucide-react';
import { profileService } from '../services/profileService.js';
import { getApiErrorMessage } from '../services/api.js';
import { useAuthStore } from '../stores/authStore.js';
import { useToastStore } from '../stores/toastStore.js';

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
    return (
      <div className="py-16 flex justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-indigo-500" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Profile Settings</h1>
        <p className="text-sm text-slate-400">Manage your public identity, bio, and contact visibility.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <section className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 space-y-4">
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
                  <button
                    type="button"
                    onClick={() => setValue('profilePhotoUrl', '', { shouldDirty: true })}
                    className="px-3 py-2 rounded-lg border border-slate-700 hover:border-rose-500/60 text-xs text-slate-300 hover:text-rose-300"
                  >
                    Remove
                  </button>
                )}
              </div>
              <p className="text-xs text-slate-400">PNG, JPG, WebP, or GIF up to 2 MB.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Full Name</label>
              <input
                {...register('fullName', { required: true })}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Username</label>
              <input
                {...register('username', { required: true })}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Professional Title</label>
              <input
                {...register('professionalTitle')}
                placeholder="e.g. Full-Stack Engineer"
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Location</label>
              <input
                {...register('location')}
                placeholder="e.g. Austin, TX"
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Profile Photo URL (optional)</label>
              <input
                {...register('profilePhotoUrl')}
                placeholder="https://... (or use Upload Image above)"
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Website</label>
              <input
                {...register('website')}
                placeholder="https://..."
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-1">Biography</label>
            <textarea
              rows={4}
              {...register('bio')}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              placeholder="Tell visitors about your background and focus..."
            />
          </div>
        </section>

        <section className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 space-y-4">
          <h2 className="text-lg font-semibold text-white">Contact & Privacy</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Public Email</label>
              <input
                type="email"
                {...register('publicEmail')}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              />
              <label className="mt-2 inline-flex items-center gap-2 text-sm text-slate-300">
                <input type="checkbox" {...register('emailVisible')} className="rounded border-slate-700" />
                Display email on public portfolio
              </label>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1">Phone</label>
              <input
                {...register('phone')}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
              />
              <label className="mt-2 inline-flex items-center gap-2 text-sm text-slate-300">
                <input type="checkbox" {...register('phoneVisible')} className="rounded border-slate-700" />
                Display phone on public portfolio
              </label>
            </div>
          </div>
          <label className="inline-flex items-center gap-2 text-sm text-slate-200 pt-2">
            <input type="checkbox" {...register('isPublic')} className="rounded border-slate-700" />
            Make profile discoverable when portfolio is published
          </label>
        </section>

        <section className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 space-y-4">
          <h2 className="text-lg font-semibold text-white">Social Links</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {['github', 'linkedin', 'twitter', 'dribbble', 'behance', 'youtube'].map((network) => (
              <div key={network}>
                <label className="block text-sm font-medium text-slate-300 mb-1 capitalize">{network}</label>
                <input
                  {...register(`socialLinks.${network}`)}
                  placeholder={`https://${network}.com/...`}
                  className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
                />
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">Languages</h2>
            <button
              type="button"
              onClick={() => append({ name: '', proficiency: 'Professional' })}
              className="inline-flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200"
            >
              <Plus className="h-4 w-4" />
              Add language
            </button>
          </div>
          {fields.length === 0 ? (
            <p className="text-sm text-slate-400">No languages added yet.</p>
          ) : (
            <div className="space-y-3">
              {fields.map((field, index) => (
                <div key={field.id} className="flex flex-wrap sm:flex-nowrap items-center gap-3">
                  <input
                    {...register(`languages.${index}.name`)}
                    placeholder="Language (e.g. English)"
                    className="flex-1 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
                  />
                  <select
                    {...register(`languages.${index}.proficiency`)}
                    className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white"
                  >
                    <option value="Native">Native</option>
                    <option value="Fluent">Fluent</option>
                    <option value="Professional">Professional</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Basic">Basic</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    className="p-2 text-rose-400 hover:text-rose-300"
                    aria-label="Remove language"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-sm font-medium text-white"
          >
            {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            Save profile
          </button>
        </div>
      </form>
    </div>
  );
}
