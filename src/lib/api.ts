import { anonApiKey, functionsBaseUrl, supabase } from '@/lib/supabase';

export class ApiError extends Error {
  status: number;
  code: string;
  constructor(message: string, status: number, code: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

export async function callFunction<T>(name: string, body: Record<string, unknown>): Promise<T> {
  const { data: sessionData } = await supabase.auth.getSession();
  const token = sessionData.session?.access_token;
  if (!token) throw new ApiError('no_session', 401, 'no_session');

  let response: Response;
  try {
    response = await fetch(`${functionsBaseUrl}/${name}`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        apikey: anonApiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });
  } catch {
    throw new ApiError('network', 0, 'network');
  }

  const json: unknown = await response.json().catch(() => null);
  if (!response.ok) {
    const code =
      json && typeof json === 'object' && 'error' in json && typeof json.error === 'string'
        ? json.error
        : 'server_error';
    throw new ApiError(code, response.status, code);
  }
  if (!json || typeof json !== 'object') throw new ApiError('invalid_response', response.status, 'invalid_response');
  return json as T;
}