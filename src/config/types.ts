export type TimeUnit = 'days' | 'hours' | 'minutes' | 'seconds';

export interface CopyConfig {
  name: string;
  jobTitle: string;
  heading: string;
  openingLine: string;
  congratulationsMessage: string;
  timeUnits: Record<TimeUnit, string>;
}

export interface CountdownConfig {
  targetAt: string;
  timeZone: string;
}

export interface RuntimeConfig {
  copy: CopyConfig;
  countdown: CountdownConfig | null;
}

export interface RemainingTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalSeconds: number;
  isComplete: boolean;
}
