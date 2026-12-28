const VISITS_STORAGE_KEY = 'lunchbox_visits_v1';

export function detectDevice() {
  const ua = navigator.userAgent || '';
  if (/iPhone|iPad|iPod/i.test(ua)) return 'iPhone';
  if (/Android/i.test(ua)) return 'Android';
  return 'Desktop';
}

export function detectBrowser() {
  const ua = navigator.userAgent || '';
  if (/Edg/i.test(ua)) return 'Edge';
  if (/Chrome/i.test(ua) && !/Edg/i.test(ua)) return 'Chrome';
  if (/Safari/i.test(ua) && !/Chrome/i.test(ua)) return 'Safari';
  if (/Firefox/i.test(ua)) return 'Firefox';
  return 'Navigateur';
}

export function detectSource() {
  const ref = (document.referrer || '').toLowerCase();
  const params = new URLSearchParams(window.location.search);
  if (params.get('src') === 'qr' || params.get('utm_source') === 'qr') return 'QR Code';
  if (ref.includes('instagram')) return 'Instagram';
  if (ref.includes('whatsapp') || ref.includes('wa.me')) return 'WhatsApp';
  if (ref.includes('facebook') || ref.includes('fb.')) return 'Facebook';
  if (ref.includes('tiktok')) return 'TikTok';
  if (ref.includes('google')) return 'Google';
  return 'Direct';
}

export function recordVisit(sectionLabel = 'Accueil') {
  try {
    const raw = localStorage.getItem(VISITS_STORAGE_KEY);
    const list = raw ? JSON.parse(raw) : [];
    const entry = {
      id: `v-${Date.now()}-${Math.floor(Math.random() * 999)}`,
      timestamp: new Date().toISOString(),
      device: detectDevice(),
      browser: detectBrowser(),
      section: sectionLabel,
      source: detectSource(),
    };
    const updated = [entry, ...list].slice(0, 300);
    localStorage.setItem(VISITS_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // ignore storage limits
  }
}
