import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { authService } from '../services/authService.js';
import { getApiErrorMessage } from '../services/api.js';
import { useAuthStore } from '../stores/authStore.js';
import { Button } from '../components/ui/index.js';

export function VerifyEmailPage() {
  const [params] = useSearchParams();
  const token = params.get('token') || '';
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  // Verifying needs a click so that mail scanners that open links do not confirm the address.
  async function handleVerify() {
    setStatus('busy');
    setError('');
    try {
      const { user } = await authService.verifyEmail(token);
      if (useAuthStore.getState().user?._id === user._id) {
        useAuthStore.setState({ user });
      }
      setStatus('done');
    } catch (err) {
      setError(getApiErrorMessage(err));
      setStatus('idle');
    }
  }

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/70 p-8 space-y-4">
        <h1 className="text-2xl font-bold text-white">Verify your email</h1>
        {status === 'done' && (
          <>
            <p className="text-sm text-slate-300">Your email address is verified.</p>
            <Link
              to={isAuthenticated ? '/dashboard' : '/login'}
              className="inline-block text-sm text-indigo-400 hover:text-indigo-300 font-medium"
            >
              {isAuthenticated ? 'Go to dashboard' : 'Sign in'}
            </Link>
          </>
        )}
        {status !== 'done' && token && (
          <>
            <p className="text-sm text-slate-300">Confirm that this email address is yours.</p>
            <Button loading={status === 'busy'} onClick={handleVerify}>
              Verify email address
            </Button>
          </>
        )}
        {status !== 'done' && (error || !token) && (
          <p role="alert" className="text-sm text-rose-400">
            {error ? `${error}.` : 'This link is incomplete.'} You can request a new email from{' '}
            <Link to="/dashboard/settings" className="underline">
              Settings
            </Link>
            .
          </p>
        )}
      </div>
    </div>
  );
}
