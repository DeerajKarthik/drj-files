import { onPage } from './lifecycle';

/** The time where I am, and how far that is from the reader's own clock. */
const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' });

function gap(now: Date): string {
  const hours = (330 + now.getTimezoneOffset()) / 60;
  if (hours === 0) return '';
  const size = Math.abs(hours);
  const whole = Math.floor(size);
  const part = { 0: '', 0.25: '¼', 0.5: '½', 0.75: '¾' }[size - whole] ?? '';
  return `, ${whole || ''}${part} ${size > 1 ? 'hours' : 'hour'} ${hours > 0 ? 'ahead of' : 'behind'} you`;
}

function tick(): void {
  const el = document.querySelector('[data-clock]');
  const now = new Date();
  if (el) el.textContent = `${fmt.format(now)} in Surat${gap(now)}`;
}
window.setInterval(tick, 30_000);
onPage(tick);
