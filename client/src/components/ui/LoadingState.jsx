import { Loader2 } from 'lucide-react';

export function LoadingState({ label = 'Loading...' }) {
  return (
    <div className="py-16 flex flex-col items-center justify-center gap-3 text-slate-400" role="status" aria-live="polite">
      <Loader2 className="h-6 w-6 animate-spin text-indigo-500" />
      <span className="text-sm">{label}</span>
    </div>
  );
}
