import { SAMPLE_COPY, DEFAULT_TIME_ZONE } from './defaults';
import type { CopyConfig, CountdownConfig, TimeUnit } from './types';

const timeUnits: TimeUnit[] = ['days', 'hours', 'minutes', 'seconds'];

export function parseTarget(targetAt: unknown): number | null {
  if (typeof targetAt !== 'string' || !/(Z|[+-]\d{2}:?\d{2})$/i.test(targetAt)) return null;
  const value = Date.parse(targetAt);
  return Number.isFinite(value) ? value : null;
}

export function isValidTimeZone(timeZone: unknown): timeZone is string {
  if (typeof timeZone !== 'string' || !timeZone.trim()) return false;
  try {
    new Intl.DateTimeFormat('en', { timeZone }).format(0);
    return true;
  } catch {
    return false;
  }
}

export function validateCopy(value: unknown): CopyConfig {
  if (!value || typeof value !== 'object') return SAMPLE_COPY;
  const source = value as Partial<CopyConfig>;
  const labels: Partial<Record<TimeUnit, string>> = source.timeUnits && typeof source.timeUnits === 'object' ? source.timeUnits : {};
  const safeLabels = Object.fromEntries(timeUnits.map((unit) => {
    const label = labels[unit];
    return [unit, typeof label === 'string' && label.trim() ? label : SAMPLE_COPY.timeUnits[unit]];
  })) as CopyConfig['timeUnits'];

  return {
    name: safeString(source.name, SAMPLE_COPY.name),
    jobTitle: safeString(source.jobTitle, SAMPLE_COPY.jobTitle),
    heading: safeString(source.heading, SAMPLE_COPY.heading),
    openingLine: safeString(source.openingLine, SAMPLE_COPY.openingLine),
    congratulationsMessage: safeString(source.congratulationsMessage, SAMPLE_COPY.congratulationsMessage),
    timeUnits: safeLabels,
  };
}

function safeString(value: unknown, fallback: string): string {
  return typeof value === 'string' && value.trim() ? value : fallback;
}

export function normalizeCountdown(value: unknown): CountdownConfig | null {
  if (!value || typeof value !== 'object') return null;
  const source = value as Partial<CountdownConfig>;
  if (typeof source.targetAt !== 'string') return null;
  return {
    targetAt: source.targetAt,
    timeZone: isValidTimeZone(source.timeZone) ? source.timeZone : DEFAULT_TIME_ZONE,
  };
}
