import type { CopyConfig } from './types';

export const DEFAULT_TIME_ZONE = 'Asia/Jakarta';

export const SAMPLE_COPY: CopyConfig = {
  name: "[Friend's Name]",
  jobTitle: '[New Job Title]',
  heading: 'Selamat ya, {name}!',
  openingLine: 'Wah, kabar besar buat {name} nih!',
  congratulationsMessage: 'Resmi jadi {jobTitle}. Bangga banget sama kamu!',
  timeUnits: { days: 'hari', hours: 'jam', minutes: 'menit', seconds: 'detik' },
};
