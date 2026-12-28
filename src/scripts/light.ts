import { onPage } from './lifecycle';

/**
 * The light on the paper is the light in Surat. The sun's height sets its colour and strength, the time
 * of day sets its slant, and at night the moon's phase sets how much is left.
 * Low-precision solar formulas, good to about a minute.
 */
const LAT = 21.17;
const LON = 72.83;
const RAD = Math.PI / 180;
const DAY = 86_400_000;

function declinationAndNoon(now: Date): { dec: number; noon: number } {
  const day = Math.floor((now.getTime() - Date.UTC(now.getUTCFullYear(), 0, 0)) / DAY);
  const b = (2 * Math.PI * (day - 81)) / 364;
  const eot = 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b);
  // Solar noon, in minutes after 00:00 UTC.
  return { dec: 23.45 * Math.sin(b) * RAD, noon: 720 - 4 * LON - eot };
}

export interface Sky {
  /** Sun height in degrees. Below zero is night. */
  height: number;
  /** 0 at sunrise, 1 at sunset. */
  progress: number;
  /** Lit share of the moon, 0 to 1. */
  moon: number;
  sunrise: Date;
  sunset: Date;
}

export function sky(now: Date): Sky {
  const { dec, noon } = declinationAndNoon(now);
  const minutes = now.getUTCHours() * 60 + now.getUTCMinutes();
  const hour = ((((minutes - noon + 720) % 1440) + 1440) % 1440) - 720;
  const lat = LAT * RAD;
  const height = Math.asin(Math.sin(lat) * Math.sin(dec) + Math.cos(lat) * Math.cos(dec) * Math.cos((hour / 4) * RAD)) / RAD;
  const half = (Math.acos((Math.sin(-0.833 * RAD) - Math.sin(lat) * Math.sin(dec)) / (Math.cos(lat) * Math.cos(dec))) / RAD) * 4;
  const transit = now.getTime() - hour * 60_000;
  const age = (((now.getTime() - Date.UTC(2000, 0, 6, 18, 14)) / DAY) % 29.530588) / 29.530588;
  return {
    height,
    progress: (hour + half) / (2 * half),
    moon: (1 - Math.cos(2 * Math.PI * age)) / 2,
    sunrise: new Date(transit - half * 60_000),
    sunset: new Date(transit + half * 60_000),
  };
}

const time = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' });
const mix = (a: number, b: number, t: number): number => a + (b - a) * Math.min(1, Math.max(0, t));

function paint(): void {
  const now = new Date();
  const s = sky(now);
  const root = document.documentElement.style;
  const up = s.height > 0;
  const lift = s.height / 40;
  // Orange near the horizon, pale by late morning, a faint wash after dark.
  root.setProperty(
    '--sun',
    up
      ? `hsl(${mix(38, 48, lift).toFixed(0)} 90% ${mix(83, 91, lift).toFixed(0)}% / ${mix(0.34, 0.44, lift).toFixed(2)})`
      : 'hsl(44 60% 90% / 0.16)',
  );
  root.setProperty('--moon', `hsl(215 45% 75% / ${mix(0.02, 0.07, s.moon).toFixed(3)})`);
  root.setProperty('--slant', `${mix(62, 118, up ? s.progress : 0.85).toFixed(0)}deg`);

  const note = document.querySelector('[data-sky]');
  if (note) {
    const next = up ? `sets at ${time.format(s.sunset)}` : `rises at ${time.format(s.sunrise > now ? s.sunrise : new Date(s.sunrise.getTime() + DAY))}`;
    note.textContent = `It is ${time.format(now)} there now. The sun ${next}, and the moon is ${Math.round(s.moon * 100)}% lit.`;
  }
}

window.setInterval(paint, 60_000);
onPage(paint);
