import { config } from '../config';
import { onPage } from './lifecycle';
import { everything, forgetEverything, shelf } from './memory';

/** /small-print: list what is stored, delete it, then check the result against a visitor who never came. */
function describe(): string[] {
  const lines: string[] = [];
  for (const [key, value] of everything()) {
    if (key === 'reading') {
      for (const r of Object.values(shelf())) lines.push(r.done ? `You finished “${r.title}”.` : `You are ${Math.round(r.at * 100)}% into “${r.title}”.`);
    } else if (key === 'theme') lines.push(value === 'night' ? 'You like the lights off.' : 'You like the lights on.');
    else if (key === 'depth') lines.push(value === 'long' ? 'You want the longer story on papers.' : 'You want papers kept short.');
    else lines.push(`${key}: ${value.slice(0, 60)}`);
  }
  return lines;
}

async function sha256(text: string): Promise<string> {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(bytes)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function draw(): void {
  const list = document.querySelector('[data-remembered]');
  const button = document.querySelector<HTMLButtonElement>('[data-forget]');
  if (!list || !button) return;
  const lines = describe();
  list.replaceChildren(
    ...(lines.length ? lines : ['Nothing. You are a stranger here.']).map((line) => {
      const li = document.createElement('li');
      li.textContent = line;
      return li;
    }),
  );
  button.hidden = lines.length === 0;
}

document.addEventListener('click', async (event) => {
  if (!(event.target instanceof Element) || !event.target.closest('[data-forget]')) return;
  const count = everything().length;
  forgetEverything();
  const root = document.documentElement;
  const dark = config.followSystemTheme && window.matchMedia('(prefers-color-scheme: dark)').matches;
  root.dataset.theme = dark ? 'night' : config.defaultTheme;

  const yours = await sha256(JSON.stringify(everything()));
  const stranger = await sha256(JSON.stringify([]));
  const card = document.querySelector<HTMLElement>('[data-certificate]');
  if (!card) return;
  const fill = (name: string, value: string): void => {
    const el = card.querySelector(`[data-cert="${name}"]`);
    if (el) el.textContent = value;
  };
  fill('when', new Date().toLocaleString('en-GB', { dateStyle: 'long', timeStyle: 'short' }));
  fill('count', `${count} ${count === 1 ? 'record' : 'records'}`);
  fill('yours', yours.slice(0, 16));
  fill('stranger', stranger.slice(0, 16));
  fill('verdict', yours === stranger ? 'Identical. This site cannot tell you from someone who never came.' : 'Different. Something is still stored, so this certificate is void.');
  card.hidden = false;
  draw();
  card.focus();
});

onPage(draw);
