import { useEffect, useMemo, useRef, useState } from 'react';
import type { RemainingTime, TimeUnit } from '../../config/types';
import { parseTarget } from '../../config/validation';
import { getChangedUnit, getRemainingTime } from './timing';

export interface CountdownState {
  remaining: RemainingTime | null;
  changedUnit: TimeUnit | null;
}

export function useCountdown(targetAt: string | undefined): CountdownState {
  const targetMs = useMemo(() => parseTarget(targetAt), [targetAt]);
  const [now, setNow] = useState(() => Date.now());
  const previous = useRef<RemainingTime | null>(null);
  const remaining = targetMs === null ? null : getRemainingTime(targetMs, now);
  const changedUnit = getChangedUnit(previous.current, remaining);

  useEffect(() => {
    let timer: number | undefined;
    const update = () => {
      const currentTime = Date.now();
      setNow(currentTime);
      const untilNextUnitChange = targetMs === null
        ? 1000
        : Math.max(1, (targetMs - currentTime) - (Math.ceil((targetMs - currentTime) / 1000) - 1) * 1000);
      timer = window.setTimeout(update, Math.min(1000, untilNextUnitChange));
    };
    const onVisibility = () => {
      if (document.visibilityState === 'visible') {
        if (timer !== undefined) window.clearTimeout(timer);
        update();
      }
    };
    update();
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('focus', onVisibility);
    return () => {
      if (timer !== undefined) window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('focus', onVisibility);
    };
  }, [targetMs]);

  useEffect(() => {
    if (remaining) previous.current = remaining;
  }, [remaining?.totalSeconds]);

  return { remaining, changedUnit };
}
