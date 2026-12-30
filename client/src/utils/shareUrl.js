export function getShareUrl(username) {
  const clean = String(username || '').replace(/^@/, '');
  if (!clean) return '';
  const apiUrl = import.meta.env.VITE_API_URL || '';
  const apiOrigin = /^https?:\/\//i.test(apiUrl)
    ? apiUrl.replace(/\/api\/v1\/?$/, '').replace(/\/+$/, '')
    : window.location.origin;
  return `${apiOrigin}/@${encodeURIComponent(clean)}`;
}
