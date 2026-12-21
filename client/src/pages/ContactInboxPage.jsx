import { useEffect, useState } from 'react';
import { Archive, Check, Inbox, Trash2 } from 'lucide-react';
import { engagementService } from '../services/engagementService.js';
import { getApiErrorMessage } from '../services/api.js';
import { useToastStore } from '../stores/toastStore.js';
import { Badge, Card, EmptyState, LoadingState, PageHeader } from '../components/ui/index.js';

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
      <PageHeader
        title="Contact Inbox"
        description="Messages submitted through your public portfolio contact form."
        actions={
          <div className="flex items-center gap-1.5">
            {['all', 'unread', 'read', 'archived'].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${
                  filter === tab ? 'bg-indigo-600 text-white' : 'bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        }
      />

      {loading ? (
        <LoadingState label="Loading messages..." />
      ) : messages.length === 0 ? (
        <EmptyState
          icon={Inbox}
          title="No messages in this view"
          description="Incoming inquiries from your public portfolio contact form will appear here."
        />
      ) : (
        <div className="space-y-3">
          {messages.map((msg) => (
            <Card
              key={msg._id}
              padding="p-5"
              className={`space-y-3 ${
                msg.status === 'unread' ? 'border-indigo-500/50 bg-indigo-950/20' : ''
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h2 className="font-semibold text-white">{msg.subject}</h2>
                    {msg.status === 'unread' && <Badge variant="accent">Unread</Badge>}
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    From <span className="text-slate-200">{msg.senderName}</span> ({msg.senderEmail}) ·{' '}
                    {new Date(msg.createdAt).toLocaleString()}
                  </p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  {msg.status !== 'read' && (
                    <button
                      type="button"
                      onClick={() => setStatus(msg._id, 'read')}
                      className="p-2 rounded-lg text-emerald-400 hover:bg-slate-800"
                      title="Mark as read"
                      aria-label="Mark as read"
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
                      aria-label="Archive"
                    >
                      <Archive className="h-4 w-4" />
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleDelete(msg._id)}
                    className="p-2 rounded-lg text-rose-400 hover:bg-slate-800"
                    title="Delete"
                    aria-label="Delete message"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <p className="text-sm text-slate-200 whitespace-pre-line">{msg.message}</p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
