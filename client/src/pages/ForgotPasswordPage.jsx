import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { authService } from '../services/authService.js';
import { getApiErrorMessage } from '../services/api.js';
import { useToastStore } from '../stores/toastStore.js';

const schema = z.object({
  email: z.string().email('Enter a valid email address'),
});

export function ForgotPasswordPage() {
  const [submitted, setSubmitted] = useState(false);
  const { addToast } = useToastStore();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema) });

  async function onSubmit(values) {
    try {
      await authService.forgotPassword(values.email);
      setSubmitted(true);
    } catch (err) {
      addToast({ type: 'error', message: getApiErrorMessage(err) });
    }
  }

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/70 p-8">
        <h1 className="text-2xl font-bold text-white">Reset your password</h1>
        {submitted ? (
          <div className="mt-4 text-sm text-slate-300 space-y-4">
            <p>If an account exists for that email, reset instructions have been sent.</p>
            <Link to="/login" className="inline-block text-indigo-400 hover:text-indigo-300 font-medium">
              Back to sign in
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
            <div>
              <label htmlFor="fp-email" className="flex items-center gap-2 text-sm font-medium text-slate-200 mb-1.5">
                <Mail className="h-4 w-4 text-slate-400 shrink-0" />
                <span>Email</span>
              </label>
              <input
                id="fp-email"
                type="email"
                {...register('email')}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-indigo-500 focus:outline-none"
              />
              {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email.message}</p>}
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-lg bg-indigo-600 hover:bg-indigo-500 px-4 py-2.5 text-sm font-medium text-white"
            >
              Send reset link
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
