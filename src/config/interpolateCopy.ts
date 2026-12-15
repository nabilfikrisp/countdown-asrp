import type { CopyConfig } from './types';

export function interpolateCopy(template: string, copy: CopyConfig): string {
  return template.replace(/\{(name|jobTitle)\}/g, (_, key: 'name' | 'jobTitle') => copy[key] ?? '');
}
