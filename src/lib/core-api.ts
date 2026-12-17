import { env } from '@/config/env';

const REQUEST_TIMEOUT_MS = 20_000;

/** The API wraps every response in this envelope, including failures sent as HTTP 200. */
interface CoreEnvelope<T> {
  Status: number;
  Message?: string;
  Payload?: T | null;
}

export class CoreApiError extends Error {
  readonly status: number;

  constructor(endpoint: string, status: number, detail?: string) {
    super(`Mouv API "${endpoint}" failed (${status})${detail ? `: ${detail}` : ''}`);
    this.name = 'CoreApiError';
    this.status = status;
  }
}

type AccessTokenProvider = () => Promise<string | null>;

let getAccessToken: AccessTokenProvider = async () => null;

/** Wired up at startup so this module does not depend on the auth feature. */
export function setAccessTokenProvider(provider: AccessTokenProvider): void {
  getAccessToken = provider;
}

/** Calls a Mouv API endpoint and returns its unwrapped payload. */
export async function postToCore<T>(
  endpoint: string,
  body: object,
  signal?: AbortSignal
): Promise<T | null> {
  const accessKey = (await getAccessToken()) ?? env.coreApiKey;
  const timeout = AbortSignal.timeout(REQUEST_TIMEOUT_MS);

  const response = await fetch(`${env.coreApiUrl}/${endpoint}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(accessKey ? { SKEY: accessKey } : {}),
    },
    body: JSON.stringify(body),
    signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
  });

  if (!response.ok) throw new CoreApiError(endpoint, response.status);

  const envelope = (await response.json()) as CoreEnvelope<T>;
  if (envelope.Status !== 200) {
    throw new CoreApiError(endpoint, envelope.Status, envelope.Message);
  }

  return envelope.Payload ?? null;
}
