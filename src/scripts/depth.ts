import { onPage, qsa } from './lifecycle';
import { recall } from './memory';

/** Papers: one line each, or the longer story. The choice is remembered. */
function set(depth: string): void {
  const list = document.querySelector<HTMLElement>('[data-depth]');
  if (!list) return;
  list.dataset.depth = depth;
  for (const b of qsa('[data-set-depth]')) b.setAttribute('aria-pressed', String(b.dataset.setDepth === depth));
}

document.addEventListener('click', (event) => {
  const button = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-set-depth]') : null;
  const depth = button?.dataset.setDepth;
  if (!depth) return;
  set(depth);
  try {
    localStorage.setItem('depth', depth);
  } catch {
    /* lasts for this page view */
  }
});

onPage(() => set(recall('depth') === 'long' ? 'long' : 'short'));
