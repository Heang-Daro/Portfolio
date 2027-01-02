import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, MailCheck, ShieldCheck } from 'lucide-react';
import { authService } from '../services/authService.js';
import { getApiErrorMessage } from '../services/api.js';
import { useAuthStore } from '../stores/authStore.js';
import { useToastStore } from '../stores/toastStore.js';
import { Button, Card, PageHeader } from '../components/ui/index.js';

export function SettingsPage() {
  const [busy, setBusy] = useState(false);
  const [sending, setSending] = useState(false);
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

  async function handleResendVerification() {
    setSending(true);
    try {
      await authService.resendVerification();
      addToast({ type: 'success', message: 'Verification email sent. Check your inbox.' });
    } catch (err) {
      addToast({ type: 'error', message: getApiErrorMessage(err) });
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <PageHeader
        title="Account Settings"
        description="Manage your account security and active sessions."
      />

      <Card className="space-y-4">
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
        {user && !user.isEmailVerified && (
          <Button variant="secondary" loading={sending} onClick={handleResendVerification}>
            <MailCheck className="h-4 w-4" />
            Resend verification email
          </Button>
        )}
      </Card>

      <Card className="border-rose-500/30 bg-rose-950/20 space-y-3">
        <h2 className="text-lg font-semibold text-white">Active Sessions</h2>
        <p className="text-sm text-slate-300">
          Revoke all refresh tokens across all browsers and devices. You will need to sign in again.
        </p>
        <div>
          <Button variant="danger" loading={busy} onClick={handleLogoutAll}>
            <LogOut className="h-4 w-4" />
            Sign out from all devices
          </Button>
        </div>
      </Card>
    </div>
  );
}
