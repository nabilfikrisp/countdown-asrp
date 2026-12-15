import type { RemainingTime, TimeUnit } from '../../config/types';

export function getRemainingTime(targetMs: number, nowMs: number): RemainingTime {
  const totalSeconds = Math.max(0, Math.ceil((targetMs - nowMs) / 1000));
  return {
    days: Math.floor(totalSeconds / 86_400),
    hours: Math.floor((totalSeconds % 86_400) / 3_600),
    minutes: Math.floor((totalSeconds % 3_600) / 60),
    seconds: totalSeconds % 60,
    totalSeconds,
    isComplete: totalSeconds === 0,
  };
}

export function getChangedUnit(previous: RemainingTime | null, current: RemainingTime | null): TimeUnit | null {
  if (!previous || !current) return null;
  if (previous.days !== current.days) return 'days';
  if (previous.hours !== current.hours) return 'hours';
  if (previous.minutes !== current.minutes) return 'minutes';
  if (previous.seconds !== current.seconds) return 'seconds';
  return null;
}
