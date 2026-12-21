import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { KeyRound, Lock } from 'lucide-react';
import { authService } from '../services/authService.js';
import { getApiErrorMessage } from '../services/api.js';
import { useToastStore } from '../stores/toastStore.js';

const schema = z.object({
  token: z.string().min(10, 'Reset token is required'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

export function ResetPasswordPage() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { addToast } = useToastStore();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { token: params.get('token') || '', password: '' },
  });

  async function onSubmit(values) {
    try {
      await authService.resetPassword(values);
      addToast({ type: 'success', message: 'Password updated. Please sign in.' });
      navigate('/login');
    } catch (err) {
      addToast({ type: 'error', message: getApiErrorMessage(err) });
    }
  }

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/70 p-8">
        <h1 className="text-2xl font-bold text-white">Choose a new password</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <div>
            <label htmlFor="rp-token" className="flex items-center gap-2 text-sm font-medium text-slate-200 mb-1.5">
              <KeyRound className="h-4 w-4 text-slate-400 shrink-0" />
              <span>Reset Token</span>
            </label>
            <input
              id="rp-token"
              type="text"
              {...register('token')}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-indigo-500 focus:outline-none"
            />
            {errors.token && <p className="mt-1 text-xs text-rose-400">{errors.token.message}</p>}
          </div>
          <div>
            <label htmlFor="rp-pass" className="flex items-center gap-2 text-sm font-medium text-slate-200 mb-1.5">
              <Lock className="h-4 w-4 text-slate-400 shrink-0" />
              <span>New Password</span>
            </label>
            <input
              id="rp-pass"
              type="password"
              {...register('password')}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-indigo-500 focus:outline-none"
            />
            {errors.password && <p className="mt-1 text-xs text-rose-400">{errors.password.message}</p>}
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-indigo-600 hover:bg-indigo-500 px-4 py-2.5 text-sm font-medium text-white"
          >
            Reset password
          </button>
        </form>
      </div>
    </div>
  );
}
