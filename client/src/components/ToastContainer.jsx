import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';
import { useToastStore } from '../stores/toastStore.js';

export function ToastContainer() {
  const { toasts, removeToast } = useToastStore();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm w-full px-4 sm:px-0">
      {toasts.map((toast) => {
        const isError = toast.type === 'error';
        const isSuccess = toast.type === 'success';
        const Icon = isError ? AlertCircle : isSuccess ? CheckCircle2 : Info;
        const borderClass = isError
          ? 'border-rose-500/40 bg-rose-950/90 text-rose-100'
          : isSuccess
            ? 'border-emerald-500/40 bg-emerald-950/90 text-emerald-100'
            : 'border-slate-700 bg-slate-900/95 text-slate-100';

        return (
          <div
            key={toast.id}
            role="status"
            className={`flex items-start gap-3 p-3.5 rounded-xl border shadow-lg backdrop-blur ${borderClass}`}
          >
            <Icon className="h-5 w-5 shrink-0 mt-0.5" />
            <p className="text-sm flex-1">{toast.message}</p>
            <button
              type="button"
              onClick={() => removeToast(toast.id)}
              className="text-slate-400 hover:text-white"
              aria-label="Dismiss notification"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
