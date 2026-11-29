#!/usr/bin/env node
import { validateApiBase } from './ephemeral-ssh-lease.mjs';

/**
 * Zero-dependency typed ESM REST API v1 client for Servers Are Up.
 * Supports `?format=toon` for 30-50% smaller LLM catalog payloads.
 */
export function createSauClient({
  apiToken = process.env.SAU_API_TOKEN || '',
  apiBase = 'https://serversareup.com',
  timeoutMs = 15_000,
} = {}) {
  const cleanBase = validateApiBase(apiBase);

  async function req(path, { auth = false, accept = 'application/json' } = {}) {
    const headers = { Accept: accept, 'User-Agent': 'sau-api-cookbook/1.1.0' };
    if (auth) {
      if (!apiToken) throw new Error('SAU_API_TOKEN is required for authenticated routes.');
      headers.Authorization = `Bearer ${apiToken}`;
    }
    const res = await fetch(`${cleanBase}${path}`, {
      headers,
      signal: AbortSignal.timeout(timeoutMs),
    });
    const text = await res.text();
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${text.slice(0, 300)}`);
    return accept === 'text/plain' ? text : JSON.parse(text);
  }

  return {
    getVersion: () => req('/api/v1/version'),
    getCatalog: ({ format = 'json' } = {}) =>
      req(`/api/v1/catalog${format === 'toon' ? '?format=toon' : ''}`, {
        accept: format === 'toon' ? 'text/plain' : 'application/json',
      }),
    listInstances: () => req('/api/v1/instances', { auth: true }),
  };
}
