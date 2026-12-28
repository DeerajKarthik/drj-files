import { onPage, qsa, reducedMotion } from './lifecycle';
import { remember, shelf } from './memory';

let cleanup: (() => void) | undefined;

/** Keep the reader's place in a post, offer it back next time, and dim finished posts in lists. */
onPage(() => {
  cleanup?.();
  cleanup = undefined;

  const read = shelf();
  for (const row of qsa('[data-post]')) {
    if (read[row.dataset.post ?? '']?.done && !row.hasAttribute('data-read')) {
      row.dataset.read = '';
      row.querySelector('.row-title a')?.insertAdjacentHTML('beforeend', '<span class="visually-hidden"> (finished)</span>');
    }
  }

  const article = document.querySelector<HTMLElement>('[data-article]');
  const slug = article?.dataset.article;
  if (!article || !slug) return;
  const title = article.dataset.title ?? '';
  const blocks = qsa('.prose > *', article);

  const before = read[slug];
  const offer = article.querySelector<HTMLElement>('[data-resume]');
  if (offer && before && !before.done && before.at > 0.08) {
    offer.hidden = false;
    offer.querySelector('[data-resume-at]')!.textContent = `${Math.round(before.at * 100)}%`;
    offer.querySelector('button')?.addEventListener('click', () => {
      blocks[before.block]?.scrollIntoView({ block: 'center', behavior: reducedMotion() ? 'auto' : 'smooth' });
      offer.hidden = true;
    });
  }

  let timer = 0;
  const save = (): void => {
    const box = article.getBoundingClientRect();
    const at = Math.min(1, Math.max(0, (window.innerHeight * 0.75 - box.top) / box.height));
    if (window.scrollY < 200) return;
    const block = blocks.findIndex((b) => b.getBoundingClientRect().bottom > window.innerHeight * 0.4);
    const done = before?.done || at > 0.95;
    remember(slug, { title, at: done ? 1 : at, block: Math.max(0, block), ...(done && { done: true }) });
  };
  const onScroll = (): void => {
    window.clearTimeout(timer);
    timer = window.setTimeout(save, 400);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  cleanup = () => {
    window.clearTimeout(timer);
    window.removeEventListener('scroll', onScroll);
  };
});
