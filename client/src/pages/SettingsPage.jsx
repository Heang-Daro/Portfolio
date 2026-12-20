import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, ShieldCheck } from 'lucide-react';
import { authService } from '../services/authService.js';
import { getApiErrorMessage } from '../services/api.js';
import { useAuthStore } from '../stores/authStore.js';
import { useToastStore } from '../stores/toastStore.js';

export function SettingsPage() {
  const [busy, setBusy] = useState(false);
  const { user, clearSession } = useAuthStore();
  const { addToast } = useToastStore();
  const navigate = useNavigate();

  async function handleLogoutAll() {
    setBusy(true);
    try {
      await authService.logoutAll();
      clearSession();
      addToast({ type: 'success', message: 'Signed out from all devices' });
      navigate('/login');
    } catch (err) {
      addToast({ type: 'error', message: getApiErrorMessage(err) });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-white">Account Settings</h1>
        <p className="text-sm text-slate-400">Manage your account security and active sessions.</p>
      </div>

      <section className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 space-y-4">
        <div className="flex items-center gap-3">
          <ShieldCheck className="h-5 w-5 text-indigo-400" />
          <h2 className="text-lg font-semibold text-white">Account Details</h2>
        </div>
        <div className="text-sm space-y-2 text-slate-300">
          <p>
            <span className="text-slate-400">Email:</span> {user?.email}
          </p>
          <p>
            <span className="text-slate-400">Auth Provider:</span> {user?.authProvider || 'local'}
          </p>
          <p>
            <span className="text-slate-400">Email Verified:</span> {user?.isEmailVerified ? 'Yes' : 'Pending'}
          </p>
        </div>
      </section>

      <section className="rounded-xl border border-rose-500/30 bg-rose-950/20 p-6 space-y-3">
        <h2 className="text-lg font-semibold text-white">Active Sessions</h2>
        <p className="text-sm text-slate-300">
          Revoke all refresh tokens across all browsers and devices. You will need to sign in again.
        </p>
        <button
          type="button"
          onClick={handleLogoutAll}
          disabled={busy}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-500 disabled:opacity-60 text-sm font-medium text-white"
        >
          <LogOut className="h-4 w-4" />
          Sign out from all devices
        </button>
      </section>
    </div>
  );
}
