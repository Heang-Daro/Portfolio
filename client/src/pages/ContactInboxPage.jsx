import { useEffect, useState } from 'react';
import { Archive, Check, Inbox, Loader2, Trash2 } from 'lucide-react';
import { engagementService } from '../services/engagementService.js';
import { getApiErrorMessage } from '../services/api.js';
import { useToastStore } from '../stores/toastStore.js';

export function ContactInboxPage() {
  const [messages, setMessages] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const { addToast } = useToastStore();

  useEffect(() => {
    setLoading(true);
    const params = filter === 'all' ? {} : { status: filter };
    engagementService
      .listMessages(params)
      .then((res) => setMessages(res.messages))
      .catch((err) => addToast({ type: 'error', message: getApiErrorMessage(err) }))
      .finally(() => setLoading(false));
  }, [filter, addToast]);

  async function setStatus(id, status) {
    try {
      const updated = await engagementService.updateMessageStatus(id, status);
      setMessages((prev) => prev.map((m) => (m._id === id ? updated : m)));
      addToast({ type: 'success', message: `Marked as ${status}` });
    } catch (err) {
      addToast({ type: 'error', message: getApiErrorMessage(err) });
    }
  }

  async function handleDelete(id) {
    try {
      await engagementService.deleteMessage(id);
      setMessages((prev) => prev.filter((m) => m._id !== id));
      addToast({ type: 'info', message: 'Message deleted' });
    } catch (err) {
      addToast({ type: 'error', message: getApiErrorMessage(err) });
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Contact Inbox</h1>
          <p className="text-sm text-slate-400">Messages submitted through your public portfolio contact form.</p>
        </div>

        <div className="flex items-center gap-2">
          {['all', 'unread', 'read', 'archived'].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${
                filter === tab ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="py-16 flex justify-center">
          <Loader2 className="h-6 w-6 animate-spin text-indigo-500" />
        </div>
      ) : messages.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-800 p-12 text-center text-slate-400">
          <Inbox className="h-8 w-8 mx-auto mb-2 text-slate-500" />
          <p className="text-sm">No messages in this view.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {messages.map((msg) => (
            <div
              key={msg._id}
              className={`rounded-xl border p-5 space-y-3 ${
                msg.status === 'unread'
                  ? 'border-indigo-500/50 bg-indigo-950/20'
                  : 'border-slate-800 bg-slate-900/50'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-semibold text-white">{msg.subject}</h2>
                  <p className="text-xs text-slate-400">
                    From <span className="text-slate-200">{msg.senderName}</span> ({msg.senderEmail}) ·{' '}
                    {new Date(msg.createdAt).toLocaleString()}
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  {msg.status !== 'read' && (
                    <button
                      type="button"
                      onClick={() => setStatus(msg._id, 'read')}
                      className="p-2 rounded-lg text-emerald-400 hover:bg-slate-800"
                      title="Mark as read"
                    >
                      <Check className="h-4 w-4" />
                    </button>
                  )}
                  {msg.status !== 'archived' && (
                    <button
                      type="button"
                      onClick={() => setStatus(msg._id, 'archived')}
                      className="p-2 rounded-lg text-amber-400 hover:bg-slate-800"
                      title="Archive"
                    >
                      <Archive className="h-4 w-4" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleDelete(msg._id)}
                    className="p-2 rounded-lg text-rose-400 hover:bg-slate-800"
                    title="Delete"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <p className="text-sm text-slate-200 whitespace-pre-line">{msg.message}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
