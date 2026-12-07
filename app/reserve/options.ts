export const reservationOptions = {
  'dinner-film': 'Kitchen & Cinema · Dinner and a film',
  artist: 'Music · Artist development',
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

const desks: Record<Experience, string> = {
  'dinner-film': 'CONCIERGE', 'private-dining': 'KITCHEN', cinema: 'CINEMA', music: 'MUSIC', artist: 'MUSIC',
  live: 'LIVE', 'sound-hall': 'EVENTS', conference: 'EVENTS', presidential: 'CONCIERGE', vvip: 'CONCIERGE',
};

export function reservationProvider(experience: Experience) {
  const endpoint = process.env[`RESERVATION_${desks[experience]}_WEBHOOK_URL`] || process.env.RESERVATION_WEBHOOK_URL;
  try {
    const provider = new URL(endpoint ?? '');
    return provider.protocol === 'https:' ? provider : null;
  } catch {
    return null;
  }
}
