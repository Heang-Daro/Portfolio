import { useEffect, useState } from 'react';
import { Copy, Download, QrCode } from 'lucide-react';
import { engagementService } from '../services/engagementService.js';
import { getApiErrorMessage } from '../services/api.js';
import { useToastStore } from '../stores/toastStore.js';
import { Button, Card, LoadingState, PageHeader } from '../components/ui/index.js';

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
    return <LoadingState label="Generating your QR code..." />;
  }

  return (
    <div className="space-y-6 max-w-xl">
      <PageHeader
        title="Portfolio QR Code"
        description="Share your public portfolio on resumes, business cards, and slides."
      />

      <Card padding="p-8" className="flex flex-col items-center text-center space-y-5">
        {qr?.pngDataUrl ? (
          <img
            src={qr.pngDataUrl}
            alt="Portfolio QR Code"
            className="h-56 w-56 rounded-2xl bg-white p-2.5 shadow-lg"
          />
        ) : (
          <QrCode className="h-24 w-24 text-slate-600" />
        )}

        <div className="w-full flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5">
          <span className="text-sm text-slate-300 truncate flex-1 text-left font-mono">{qr?.publicUrl}</span>
          <Button variant="ghost" size="sm" onClick={copyUrl}>
            <Copy className="h-3.5 w-3.5" /> Copy
          </Button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <Button onClick={() => engagementService.downloadQr('png')}>
            <Download className="h-4 w-4" /> Download PNG
          </Button>
          <Button variant="secondary" onClick={() => engagementService.downloadQr('svg')}>
            <Download className="h-4 w-4" /> Download SVG
          </Button>
        </div>
      </Card>
    </div>
  );
}
