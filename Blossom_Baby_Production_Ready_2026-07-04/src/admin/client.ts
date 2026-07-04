const TOKEN_KEY = 'blossom-admin-access';
const REFRESH_KEY = 'blossom-admin-refresh';

export type AdminSession = { accessToken: string; refreshToken: string; roles: string[]; expiresAt?: number };

const apiOrigin = (import.meta.env.VITE_ADMIN_API_URL || import.meta.env.VITE_API_ORIGIN || '').replace(/\/$/, '');

export const isAdminBackendConfigured = Boolean(apiOrigin);

function decodeRoles(token: string): string[] {
  try { return (JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))) as { roles?: string[] }).roles ?? []; } catch { return []; }
}

export function readAdminSession(): AdminSession | null {
  const accessToken = sessionStorage.getItem(TOKEN_KEY);
  const refreshToken = sessionStorage.getItem(REFRESH_KEY) ?? '';
  if (!accessToken) return null;
  const payload = JSON.parse(atob(accessToken.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))) as { exp?: number };
  if (payload.exp && payload.exp * 1000 <= Date.now()) { clearAdminSession(); return null; }
  return { accessToken, refreshToken, roles: decodeRoles(accessToken), expiresAt: payload.exp ? payload.exp * 1000 : undefined };
}

export function clearAdminSession() { sessionStorage.removeItem(TOKEN_KEY); sessionStorage.removeItem(REFRESH_KEY); }

export async function loginAdmin(email: string, password: string) {
  if (!isAdminBackendConfigured) throw new Error('Admin backend is not configured');
  const response = await fetch(`${apiOrigin}/api/v1/auth/login`, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Device-Id': crypto.randomUUID() }, body: JSON.stringify({ email, password, deviceName: 'Admin Web', rememberMe: false }) });
  if (!response.ok) throw new Error('Authentication failed');
  const envelope = await response.json() as { data?: { accessToken: string; refreshToken: string }; accessToken?: string; refreshToken?: string };
  const data = envelope.data ?? envelope;
  if (!data.accessToken) throw new Error('Invalid authentication response');
  const roles = decodeRoles(data.accessToken);
  if (!roles.some((role) => ['super-administrator','administrator','content-manager','marketing-manager','editor','viewer','super_admin','admin'].includes(role))) throw new Error('Administrative role required');
  sessionStorage.setItem(TOKEN_KEY, data.accessToken); sessionStorage.setItem(REFRESH_KEY, data.refreshToken ?? '');
  return readAdminSession();
}

export async function adminRequest<T>(path: string, init?: RequestInit): Promise<T> {
  if (!isAdminBackendConfigured) throw new Error('Admin backend is not configured');
  const session = readAdminSession();
  if (!session) throw new Error('Session required');
  const response = await fetch(`${apiOrigin}${path}`, { ...init, headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${session.accessToken}`, ...init?.headers } });
  if (response.status === 401) clearAdminSession();
  if (!response.ok) throw new Error(`Request failed (${response.status})`);
  const body = await response.json() as { data?: T } | T;
  return typeof body === 'object' && body !== null && 'data' in body ? (body as { data: T }).data : body as T;
}
