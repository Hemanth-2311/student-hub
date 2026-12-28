import type { AppState, AuthSession } from '../types';

/**
 * Configure these two PUBLIC constants from Supabase Project Settings -> API.
 * Never place a service_role key or password here.
 */
export const SUPABASE_URL = 'YOUR_SUPABASE_URL';
export const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY';

export const isSupabaseConfigured = (): boolean =>
  SUPABASE_URL.startsWith('https://') &&
  !SUPABASE_URL.includes('YOUR_SUPABASE_URL') &&
  SUPABASE_ANON_KEY.length > 20 &&
  !SUPABASE_ANON_KEY.includes('YOUR_SUPABASE_ANON_KEY');

const SESSION_KEY = 'eh_auth_session_v1';

export const loadStoredSession = (): AuthSession | null => {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AuthSession;
    if (parsed?.access_token && parsed?.user?.id) return parsed;
    return null;
  } catch {
    return null;
  }
};

export const saveStoredSession = (session: AuthSession | null): void => {
  try {
    if (!session) localStorage.removeItem(SESSION_KEY);
    else localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch {
    // ignore storage errors
  }
};

const baseHeaders = (token?: string): Record<string, string> => ({
  'Content-Type': 'application/json',
  apikey: SUPABASE_ANON_KEY,
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
});

async function sbFetch<T>(path: string, init: RequestInit, token?: string): Promise<T> {
  if (!isSupabaseConfigured()) {
    throw new Error('Cloud sync is not configured yet. Using local storage mode.');
  }
  const res = await fetch(`${SUPABASE_URL}${path}`, {
    ...init,
    headers: {
      ...baseHeaders(token),
      ...(init.headers as Record<string, string> | undefined),
    },
  });
  const text = await res.text();
  let json: Record<string, unknown> = {};
  if (text) {
    try {
      json = JSON.parse(text) as Record<string, unknown>;
    } catch {
      json = { message: text };
    }
  }
  if (!res.ok) {
    const msg =
      (typeof json.error_description === 'string' && json.error_description) ||
      (typeof json.msg === 'string' && json.msg) ||
      (typeof json.message === 'string' && json.message) ||
      `Request failed (${res.status})`;
    throw new Error(msg);
  }
  return json as T;
}

export async function signUpWithEmail(
  email: string,
  password: string,
  name: string
): Promise<{ session: AuthSession | null; needsConfirm: boolean }> {
  const data = await sbFetch<{
    access_token?: string;
    refresh_token?: string;
    user?: { id: string; email?: string };
  }>('/auth/v1/signup', {
    method: 'POST',
    body: JSON.stringify({
      email: email.trim().toLowerCase(),
      password,
      data: { name: name.trim().slice(0, 80) },
    }),
  });
  if (data.access_token && data.refresh_token && data.user?.id) {
    const session: AuthSession = {
      access_token: data.access_token,
      refresh_token: data.refresh_token,
      user: { id: data.user.id, email: data.user.email || email },
    };
    saveStoredSession(session);
    return { session, needsConfirm: false };
  }
  return { session: null, needsConfirm: true };
}

export async function signInWithEmail(email: string, password: string): Promise<AuthSession> {
  const data = await sbFetch<{
    access_token: string;
    refresh_token: string;
    user: { id: string; email?: string };
  }>('/auth/v1/token?grant_type=password', {
    method: 'POST',
    body: JSON.stringify({
      email: email.trim().toLowerCase(),
      password,
    }),
  });
  const session: AuthSession = {
    access_token: data.access_token,
    refresh_token: data.refresh_token,
    user: { id: data.user.id, email: data.user.email || email },
  };
  saveStoredSession(session);
  return session;
}

export async function refreshAuthSession(refreshToken: string): Promise<AuthSession | null> {
  try {
    const data = await sbFetch<{
      access_token: string;
      refresh_token: string;
      user: { id: string; email?: string };
    }>('/auth/v1/token?grant_type=refresh_token', {
      method: 'POST',
      body: JSON.stringify({ refresh_token: refreshToken }),
    });
    const session: AuthSession = {
      access_token: data.access_token,
      refresh_token: data.refresh_token,
      user: { id: data.user.id, email: data.user.email || '' },
    };
    saveStoredSession(session);
    return session;
  } catch {
    saveStoredSession(null);
    return null;
  }
}

export async function sendPasswordReset(email: string): Promise<void> {
  await sbFetch('/auth/v1/recover', {
    method: 'POST',
    body: JSON.stringify({ email: email.trim().toLowerCase() }),
  });
}

export async function signOutAccount(token?: string): Promise<void> {
  if (token && isSupabaseConfigured()) {
    try {
      await fetch(`${SUPABASE_URL}/auth/v1/logout`, {
        method: 'POST',
        headers: baseHeaders(token),
      });
    } catch {
      // ignore network error on logout
    }
  }
  saveStoredSession(null);
}

export interface RemoteProfile {
  id: string;
  email: string;
  name: string;
  year: string;
  branch: string;
  app_data: Partial<AppState> | null;
}

export async function fetchMyProfile(session: AuthSession): Promise<RemoteProfile | null> {
  const rows = await sbFetch<RemoteProfile[]>(
    `/rest/v1/profiles?id=eq.${encodeURIComponent(session.user.id)}&select=id,email,name,year,branch,app_data`,
    { method: 'GET' },
    session.access_token
  );
  return Array.isArray(rows) && rows.length > 0 ? rows[0] : null;
}

export async function saveMyProfile(session: AuthSession, state: AppState): Promise<void> {
  await sbFetch(
    `/rest/v1/profiles?id=eq.${encodeURIComponent(session.user.id)}`,
    {
      method: 'PATCH',
      headers: { Prefer: 'return=minimal' },
      body: JSON.stringify({
        name: state.name.slice(0, 80),
        year: state.year,
        branch: state.branch,
        app_data: state,
      }),
    },
    session.access_token
  );
}

/** Validate external links so javascript: or data: URIs are blocked. */
export function safeExternalUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('mailto:')) return trimmed;
  try {
    const u = new URL(trimmed);
    if (u.protocol === 'https:' || u.protocol === 'http:') return u.toString();
    return null;
  } catch {
    return null;
  }
}
