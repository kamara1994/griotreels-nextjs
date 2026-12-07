import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { DivisionSlug } from './divisions';

export type VisionImage = { src: string; title: string; caption: string; width: number; height: number };
export function visionImages(division: DivisionSlug): VisionImage[] {
  try {
    const data = JSON.parse(readFileSync(join(process.cwd(), 'public', 'vision', 'manifest.json'), 'utf8')) as Record<string, VisionImage[]>;
    return (data[division] || []).filter(item =>
      /^\/(vision\/[a-z0-9-]+|group\/cinema)\.webp$/.test(item.src) &&
      existsSync(join(process.cwd(), 'public', item.src.slice(1)))
    );
  } catch { return []; }
}
export function visionCover(division: DivisionSlug) {
  return visionImages(division)[0]?.src || `/flagship/wing-${division}.webp`;
}
