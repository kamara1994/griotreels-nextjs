export const reservationOptions = {
  'private-dining': 'Kitchen · Private dining',
  'cinema': 'Cinema · Private screening',
  'music': 'Music · Studio session',
  'live': 'Live · Broadcast production',
  'sound-hall': 'Sound Hall · Concert or private party',
  'conference': 'Conference Hall · Conference or event',
  'presidential': 'Presidential Suite · Executive reception',
  'vvip': 'VVIP lounge · Hosted private arrival',
} as const;

export type Experience = keyof typeof reservationOptions;

export function isExperience(value: unknown): value is Experience {
  return typeof value === 'string' && Object.hasOwn(reservationOptions, value);
}

export function reservationProvider() {
  try {
    const provider = new URL(process.env.RESERVATION_WEBHOOK_URL ?? '');
    return provider.protocol === 'https:' ? provider : null;
  } catch {
    return null;
  }
}
