import { useEffect, useState } from 'react';
import { Copy, Download, Loader2, QrCode } from 'lucide-react';
import { engagementService } from '../services/engagementService.js';
import { getApiErrorMessage } from '../services/api.js';
import { useToastStore } from '../stores/toastStore.js';

export function QrCodePage() {
  const [qr, setQr] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToast } = useToastStore();

  useEffect(() => {
    engagementService
      .getQrData()
      .then(setQr)
      .catch((err) => addToast({ type: 'error', message: getApiErrorMessage(err) }))
      .finally(() => setLoading(false));
  }, [addToast]);

  function copyUrl() {
    if (!qr?.publicUrl) return;
    navigator.clipboard.writeText(qr.publicUrl);
    addToast({ type: 'success', message: 'Portfolio URL copied to clipboard' });
  }

  if (loading) {
    return (
      <div className="py-16 flex justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-indigo-500" />
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-xl">
      <div>
        <h1 className="text-2xl font-bold text-white">Portfolio QR Code</h1>
        <p className="text-sm text-slate-400">
          Share your public portfolio on resumes, business cards, and slides.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-8 flex flex-col items-center text-center space-y-5">
        {qr?.pngDataUrl ? (
          <img
            src={qr.pngDataUrl}
            alt="Portfolio QR Code"
            className="h-56 w-56 rounded-xl bg-white p-2 shadow-lg"
          />
        ) : (
          <QrCode className="h-24 w-24 text-slate-600" />
        )}

        <div className="w-full flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2">
          <span className="text-sm text-slate-300 truncate flex-1 text-left">{qr?.publicUrl}</span>
          <button
            type="button"
            onClick={copyUrl}
            className="inline-flex items-center gap-1 text-xs font-medium text-indigo-400 hover:text-indigo-300"
          >
            <Copy className="h-3.5 w-3.5" /> Copy
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => engagementService.downloadQr('png')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-sm font-medium text-white"
          >
            <Download className="h-4 w-4" /> Download PNG
          </button>
          <button
            type="button"
            onClick={() => engagementService.downloadQr('svg')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-700 hover:border-slate-500 text-sm font-medium text-slate-200"
          >
            <Download className="h-4 w-4" /> Download SVG
          </button>
        </div>
      </div>
    </div>
  );
}
