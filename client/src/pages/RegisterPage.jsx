import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { AtSign, Loader2, Lock, Mail, User } from 'lucide-react';
import { authService } from '../services/authService.js';
import { getApiErrorMessage } from '../services/api.js';
import { useAuthStore } from '../stores/authStore.js';
import { useToastStore } from '../stores/toastStore.js';

const registerSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name must be at least 2 characters').max(120),
  username: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9_-]{3,30}$/, '3-30 lowercase letters, numbers, _ or -'),
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});

export function RegisterPage() {
  const navigate = useNavigate();
  const { setSession } = useAuthStore();
  const { addToast } = useToastStore();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: { fullName: '', username: '', email: '', password: '' },
  });

  async function onSubmit(values) {
    try {
      const data = await authService.register(values);
      setSession(data);
      addToast({ type: 'success', message: 'Account created! Welcome to PortfolioHub.' });
      navigate('/dashboard', { replace: true });
    } catch (err) {
      addToast({ type: 'error', message: getApiErrorMessage(err, 'Registration failed') });
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/70 p-8 shadow-xl">
        <h1 className="text-2xl font-bold text-white">Create your PortfolioHub</h1>
        <p className="mt-1 text-sm text-slate-400">Claim your public username and start building.</p>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4" noValidate>
          <div>
            <label htmlFor="reg-name" className="flex items-center gap-2 text-sm font-medium text-slate-200 mb-1.5">
              <User className="h-4 w-4 text-slate-400 shrink-0" />
              <span>Full Name</span>
            </label>
            <input
              id="reg-name"
              type="text"
              {...register('fullName')}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-indigo-500 focus:outline-none"
              placeholder="Ada Lovelace"
            />
            {errors.fullName && <p className="mt-1 text-xs text-rose-400">{errors.fullName.message}</p>}
          </div>

          <div>
            <label htmlFor="reg-username" className="flex items-center gap-2 text-sm font-medium text-slate-200 mb-1.5">
              <AtSign className="h-4 w-4 text-slate-400 shrink-0" />
              <span>Public Username</span>
            </label>
            <div className="flex items-center rounded-lg border border-slate-700 bg-slate-950 focus-within:border-indigo-500">
              <span className="pl-3.5 text-sm text-slate-400">/@</span>
              <input
                id="reg-username"
                type="text"
                {...register('username')}
                className="w-full bg-transparent px-2 py-2.5 text-sm text-white focus:outline-none"
                placeholder="adalovelace"
              />
            </div>
            {errors.username && <p className="mt-1 text-xs text-rose-400">{errors.username.message}</p>}
          </div>

          <div>
            <label htmlFor="reg-email" className="flex items-center gap-2 text-sm font-medium text-slate-200 mb-1.5">
              <Mail className="h-4 w-4 text-slate-400 shrink-0" />
              <span>Email</span>
            </label>
            <input
              id="reg-email"
              type="email"
              autoComplete="email"
              {...register('email')}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-indigo-500 focus:outline-none"
              placeholder="ada@example.com"
            />
            {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email.message}</p>}
          </div>

          <div>
            <label htmlFor="reg-password" className="flex items-center gap-2 text-sm font-medium text-slate-200 mb-1.5">
              <Lock className="h-4 w-4 text-slate-400 shrink-0" />
              <span>Password</span>
            </label>
            <input
              id="reg-password"
              type="password"
              autoComplete="new-password"
              {...register('password')}
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-indigo-500 focus:outline-none"
              placeholder="Minimum 8 characters"
            />
            {errors.password && <p className="mt-1 text-xs text-rose-400">{errors.password.message}</p>}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex items-center justify-center gap-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 px-4 py-2.5 text-sm font-medium text-white transition-colors"
          >
            {isSubmitting && <Loader2 className="h-4 w-4 animate-spin" />}
            Create account
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-400">
          Already have an account?{' '}
          <Link to="/login" className="text-indigo-400 hover:text-indigo-300 font-medium">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
