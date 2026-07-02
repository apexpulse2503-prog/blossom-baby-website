import type { UTMParameters, VisitorContext } from './types';

const anonymousKey = 'blossom-anonymous-id';
const sessionKey = 'blossom-session-id';
const landingKey = 'blossom-landing-page';
const referralKey = 'blossom-referral-code';

function randomId(prefix: string) {
  return `${prefix}_${crypto.randomUUID()}`;
}

function sessionValue(storage: Storage, key: string, factory: () => string) {
  try {
    const existing = storage.getItem(key);
    if (existing) return existing;
    const value = factory();
    storage.setItem(key, value);
    return value;
  } catch {
    return factory();
  }
}

function parseDevice(userAgent: string) {
  const mobile = /Android|iPhone|iPad|Mobile/i.test(userAgent);
  const tablet = /iPad|Tablet/i.test(userAgent);
  return tablet ? 'tablet' : mobile ? 'mobile' : 'desktop';
}

function parseOS(userAgent: string) {
  if (/Windows/i.test(userAgent)) return 'Windows';
  if (/Android/i.test(userAgent)) return 'Android';
  if (/iPhone|iPad|Mac OS/i.test(userAgent)) return 'Apple';
  if (/Linux/i.test(userAgent)) return 'Linux';
  return 'Unknown';
}

function parseBrowser(userAgent: string) {
  if (/Edg/i.test(userAgent)) return 'Edge';
  if (/Chrome/i.test(userAgent)) return 'Chrome';
  if (/Safari/i.test(userAgent)) return 'Safari';
  if (/Firefox/i.test(userAgent)) return 'Firefox';
  return 'Unknown';
}

export function captureUTM(search = window.location.search): UTMParameters {
  const params = new URLSearchParams(search);
  return {
    source: params.get('utm_source') ?? undefined,
    medium: params.get('utm_medium') ?? undefined,
    campaign: params.get('utm_campaign') ?? undefined,
    content: params.get('utm_content') ?? undefined,
    term: params.get('utm_term') ?? undefined,
  };
}

export function captureReferralCode(search = window.location.search) {
  const params = new URLSearchParams(search);
  const incoming = params.get('ref') ?? params.get('referral');
  if (incoming) {
    try {
      sessionStorage.setItem(referralKey, incoming.slice(0, 80));
    } catch {
      return incoming.slice(0, 80);
    }
  }
  try {
    return sessionStorage.getItem(referralKey) ?? undefined;
  } catch {
    return incoming?.slice(0, 80);
  }
}

export function detectTrafficSource(referrer = document.referrer, utm = captureUTM()) {
  const source = utm.source?.toLowerCase();
  const medium = utm.medium?.toLowerCase();
  if (source?.includes('email') || medium?.includes('email')) return 'email-campaign';
  if (source?.includes('qr') || medium?.includes('qr')) return 'qr-code';
  if (source) return source;
  if (!referrer) return 'direct';
  let host = '';
  try {
    host = new URL(referrer).hostname.toLowerCase();
  } catch {
    return 'referral';
  }
  if (host.includes('google.')) return 'google';
  if (host.includes('instagram.')) return 'instagram';
  if (host.includes('tiktok.')) return 'tiktok';
  if (host.includes('youtube.')) return 'youtube';
  if (host.includes('t.me') || host.includes('telegram.')) return 'telegram';
  if (host.includes('facebook.')) return 'facebook';
  if (host.includes('linkedin.')) return 'linkedin';
  return 'referral';
}

export function getVisitorContext(): VisitorContext {
  const userAgent = navigator.userAgent;
  const utm = captureUTM();
  const landingPage = sessionValue(
    sessionStorage,
    landingKey,
    () => `${location.pathname}${location.search}`,
  );
  return {
    anonymousId: sessionValue(localStorage, anonymousKey, () => randomId('visitor')),
    sessionId: sessionValue(sessionStorage, sessionKey, () => randomId('session')),
    language: document.documentElement.lang || 'en',
    referralSource: detectTrafficSource(document.referrer, utm),
    referralCode: captureReferralCode(),
    utm,
    device: parseDevice(userAgent),
    operatingSystem: parseOS(userAgent),
    browser: parseBrowser(userAgent),
    landingPage,
    currentPage: location.pathname,
  };
}
