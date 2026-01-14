import type { StaticImageData } from 'next/image';

import aries from '../assets/zodiac/aries.png';
import taurus from '../assets/zodiac/taurus.png';
import gemini from '../assets/zodiac/gemini.png';
import cancer from '../assets/zodiac/cancer.png';
import leo from '../assets/zodiac/leo.png';
import virgo from '../assets/zodiac/virgo.png';
import libra from '../assets/zodiac/libra.png';
import scorpio from '../assets/zodiac/scorpio.png';
import sagittarius from '../assets/zodiac/sagittarius.png';
import capricorn from '../assets/zodiac/capricorn.png';
import aquarius from '../assets/zodiac/aquarius.png';
import pisces from '../assets/zodiac/pisces.png';

const signImages: Record<string, StaticImageData> = {
  aries,
  taurus,
  gemini,
  cancer,
  leo,
  virgo,
  libra,
  scorpio,
  sagittarius,
  capricorn,
  aquarius,
  pisces,
};

const monthImages: Record<number, StaticImageData> = {
  1: capricorn,
  2: aquarius,
  3: pisces,
  4: aries,
  5: taurus,
  6: gemini,
  7: cancer,
  8: leo,
  9: virgo,
  10: libra,
  11: scorpio,
  12: sagittarius,
};

export function getZodiacImage(sign: string, month: number): StaticImageData {
  const normalized = sign.toLowerCase();
  return signImages[normalized] || monthImages[month] || capricorn;
}

export function getZodiacImageAlt(sign: string, month: number): string {
  const normalized = sign.toLowerCase();
  if (signImages[normalized]) {
    return `${normalized} zodiac symbol`;
  }
  if (monthImages[month]) {
    return `zodiac symbol for month ${month}`;
  }
  return 'zodiac symbol';
}
