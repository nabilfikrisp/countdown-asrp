import { SAMPLE_COPY } from './defaults';
import { normalizeCountdown, validateCopy } from './validation';
import type { RuntimeConfig } from './types';

async function loadJson(path: string): Promise<unknown> {
  try {
    const url = new URL(`${import.meta.env.BASE_URL}${path}`, window.location.href);
    const response = await fetch(url, { cache: 'no-store' });
    if (!response.ok) return null;
    return await response.json() as unknown;
  } catch {
    return null;
  }
}

export async function loadRuntimeConfig(): Promise<RuntimeConfig> {
  const [copyValue, countdownValue] = await Promise.all([
    loadJson('copy.json'),
    loadJson('countdown.json'),
  ]);
  return {
    copy: copyValue === null ? SAMPLE_COPY : validateCopy(copyValue),
    countdown: normalizeCountdown(countdownValue),
  };
}
