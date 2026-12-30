import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2, Mail, MessageSquare, Send, Tag, User } from 'lucide-react';
import { engagementService } from '../services/engagementService.js';
import { getApiErrorMessage } from '../services/api.js';
import { useToastStore } from '../stores/toastStore.js';
import { PortfolioRenderer } from '../components/PortfolioRenderer.jsx';
import { getInitials } from '../components/layouts/layoutUtils.jsx';

function setDocumentFavicon(href) {
  if (!href) return;
  let link = document.querySelector("link[rel='icon']");
  if (!link) {
    link = document.createElement('link');
    link.rel = 'icon';
    document.head.appendChild(link);
  }
  link.href = href;
}

function createCircularFavicon(photoUrl, fullName) {
  return new Promise((resolve) => {
    const size = 64;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    if (photoUrl) {
      const img = new window.Image();
      if (/^https?:\/\//i.test(photoUrl)) {
        img.crossOrigin = 'anonymous';
      }
      img.onload = () => {
        try {
          ctx.beginPath();
          ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
          ctx.closePath();
          ctx.clip();
          ctx.drawImage(img, 0, 0, size, size);
          resolve(canvas.toDataURL('image/png'));
        } catch {
          resolve(photoUrl);
        }
      };
      img.onerror = () => resolve(photoUrl);
      img.src = photoUrl;
      return;
    }

    const grad = ctx.createLinearGradient(0, 0, size, size);
    grad.addColorStop(0, '#22d3ee');
    grad.addColorStop(1, '#6366f1');
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 26px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(getInitials(fullName), size / 2, size / 2 + 1);
    resolve(canvas.toDataURL('image/png'));
  });
}

const contactSchema = z.object({
  senderName: z.string().trim().min(2, 'Please enter your name'),
  senderEmail: z.string().email('Please enter a valid email'),
  subject: z.string().trim().min(2, 'Subject is required'),
  message: z.string().trim().min(10, 'Message must be at least 10 characters'),
  website: z.string().optional(),
});

export function PublicPortfolioPage() {
  const { username: rawUsername } = useParams();
  const username = (rawUsername || '').replace(/^@/, '');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [sent, setSent] = useState(false);
  const { addToast } = useToastStore();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: { senderName: '', senderEmail: '', subject: '', message: '', website: '' },
  });

  useEffect(() => {
    let active = true;
    setLoading(true);
    setErrorMessage('');
    engagementService
      .getPublicPortfolio(username)
      .then((res) => {
        if (!active) return;
        setData(res);
        document.title =
          res.portfolio?.seo?.title || `${res.profile.fullName} (@${res.profile.username}) — PortfolioHub`;
        createCircularFavicon(res.profile?.profilePhotoUrl, res.profile?.fullName).then((iconHref) => {
          if (active) setDocumentFavicon(iconHref);
        });
      })
      .catch((err) => {
        if (!active) return;
        setErrorMessage(
          getApiErrorMessage(err, 'This portfolio does not exist or is currently set to draft.'),
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
      setDocumentFavicon('/favicon.svg');
    };
  }, [username]);

  async function onSubmitContact(values) {
    try {
      await engagementService.sendPublicContact(username, values);
      setSent(true);
      reset();
      addToast({ type: 'success', message: 'Your message has been sent!' });
    } catch (err) {
      addToast({ type: 'error', message: getApiErrorMessage(err, 'Could not send message') });
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-200">
        <Loader2 className="h-7 w-7 animate-spin text-indigo-500" />
      </div>
    );
  }

  if (errorMessage || !data) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-950 text-slate-200 px-4 text-center">
        <h1 className="text-3xl font-bold text-white">Portfolio not found</h1>
        <p className="mt-2 text-sm text-slate-400">
          {errorMessage || 'This portfolio does not exist or is currently set to draft.'}
        </p>
      </div>
    );
  }

  const contactForm = (
    <div className="max-w-xl">
      <h2 className="text-2xl font-bold mb-2">Get in Touch</h2>
      <p className="text-sm opacity-80 mb-6">Send a direct message to {data.profile.fullName}.</p>
      {sent ? (
        <div className="p-4 rounded-xl border border-emerald-500/40 bg-emerald-500/10 text-sm">
          Thank you! Your message has been delivered.
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmitContact)} className="space-y-4">
          {/* Honeypot field hidden from human users */}
          <input type="text" tabIndex={-1} autoComplete="off" className="hidden" {...register('website')} />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <div className="relative">
                <User className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 opacity-50" />
                <input
                  {...register('senderName')}
                  placeholder="Your Name"
                  className="w-full rounded-lg border border-current/20 bg-transparent pl-9 pr-3.5 py-2.5 text-sm focus:outline-none"
                />
              </div>
              {errors.senderName && <p className="mt-1 text-xs text-rose-400">{errors.senderName.message}</p>}
            </div>
            <div>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 opacity-50" />
                <input
                  type="email"
                  {...register('senderEmail')}
                  placeholder="Your Email"
                  className="w-full rounded-lg border border-current/20 bg-transparent pl-9 pr-3.5 py-2.5 text-sm focus:outline-none"
                />
              </div>
              {errors.senderEmail && <p className="mt-1 text-xs text-rose-400">{errors.senderEmail.message}</p>}
            </div>
          </div>
          <div>
            <div className="relative">
              <Tag className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 opacity-50" />
              <input
                {...register('subject')}
                placeholder="Subject"
                className="w-full rounded-lg border border-current/20 bg-transparent pl-9 pr-3.5 py-2.5 text-sm focus:outline-none"
              />
            </div>
            {errors.subject && <p className="mt-1 text-xs text-rose-400">{errors.subject.message}</p>}
          </div>
          <div>
            <div className="relative">
              <MessageSquare className="pointer-events-none absolute left-3 top-3 h-4 w-4 opacity-50" />
              <textarea
                rows={4}
                {...register('message')}
                placeholder="Your message..."
                className="w-full rounded-lg border border-current/20 bg-transparent pl-9 pr-3.5 py-2.5 text-sm focus:outline-none"
              />
            </div>
            {errors.message && <p className="mt-1 text-xs text-rose-400">{errors.message.message}</p>}
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-sm text-white bg-indigo-600 hover:bg-indigo-500"
          >
            <Send className="h-4 w-4" />
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </button>
        </form>
      )}
    </div>
  );

  return (
    <div className="min-h-screen">
      <PortfolioRenderer
        profile={data.profile}
        portfolio={data.portfolio}
        education={data.education}
        experience={data.experience}
        skills={data.skills}
        certificates={data.certificates}
        projects={data.projects}
        contactSection={contactForm}
        onProjectClick={(projectId) => engagementService.trackProjectView(username, projectId)}
      />
    </div>
  );
}
