import test from 'node:test';
import assert from 'node:assert/strict';
import { isValidTimeZone, normalizeCountdown, parseTarget, validateCopy } from '../../config/validation';
import { interpolateCopy } from '../../config/interpolateCopy';
import { getChangedUnit, getRemainingTime } from './timing';

test('remaining time uses ceiling so the display never reaches zero early', () => {
  assert.deepEqual(getRemainingTime(10_000, 1), {
    days: 0, hours: 0, minutes: 0, seconds: 10, totalSeconds: 10, isComplete: false,
  });
  assert.equal(getRemainingTime(10_000, 10_000).isComplete, true);
  assert.equal(getRemainingTime(10_000, 11_000).totalSeconds, 0);
});

test('target timestamps require an explicit offset and resolve to one instant', () => {
  assert.equal(parseTarget('2030-01-01T12:00:00+07:00'), Date.parse('2030-01-01T05:00:00Z'));
  assert.equal(parseTarget('2030-01-01T12:00:00'), null);
  assert.equal(parseTarget('not a date'), null);
});

test('fractional target seconds schedule the final transition at the exact boundary', () => {
  const targetMs = Date.parse('2030-01-01T05:00:00.500Z');
  assert.equal(getRemainingTime(targetMs, targetMs - 0.5).totalSeconds, 1);
  assert.equal(getRemainingTime(targetMs, targetMs).isComplete, true);
  assert.equal(getRemainingTime(targetMs, targetMs + 1).isComplete, true);
});

test('rollovers identify the largest changed unit', () => {
  assert.equal(getChangedUnit(
    { days: 0, hours: 1, minutes: 0, seconds: 0, totalSeconds: 3600, isComplete: false },
    { days: 0, hours: 0, minutes: 59, seconds: 59, totalSeconds: 3599, isComplete: false },
  ), 'hours');
  assert.equal(getChangedUnit(
    { days: 0, hours: 0, minutes: 1, seconds: 0, totalSeconds: 60, isComplete: false },
    { days: 0, hours: 0, minutes: 0, seconds: 59, totalSeconds: 59, isComplete: false },
  ), 'minutes');
});

test('time zone validation accepts IANA names and rejects invalid values', () => {
  assert.equal(isValidTimeZone('Asia/Jakarta'), true);
  assert.equal(isValidTimeZone('Invalid/Zone'), false);
});

test('runtime config uses a safe default zone and validates visitor copy fields', () => {
  assert.deepEqual(normalizeCountdown({ targetAt: '2030-01-01T12:00:00+07:00', timeZone: 'Bad/Zone' }), {
    targetAt: '2030-01-01T12:00:00+07:00', timeZone: 'Asia/Jakarta',
  });
  const copy = validateCopy({ name: 'Ayu', jobTitle: 'Team Lead', heading: 'Selamat {name}!' });
  assert.equal(interpolateCopy(copy.heading, copy), 'Selamat Ayu!');
  assert.equal(copy.timeUnits.seconds, 'detik');
});
