import { copyText } from './copy';
import { onPage } from './lifecycle';

/** Select a line in a post to copy it with a citation and a link that opens the page at that line. */
let button: HTMLButtonElement | undefined;

const encode = (s: string): string => encodeURIComponent(s).replace(/-/g, '%2D');

function fragment(text: string): string {
  const words = text.split(' ');
  if (words.length <= 8) return encode(text);
  return `${encode(words.slice(0, 4).join(' '))},${encode(words.slice(-4).join(' '))}`;
}

/** Grow a range to whole words: links to text only match on word boundaries. */
function wholeWords(range: Range): Range {
  const r = range.cloneRange();
  const letter = /[\p{L}\p{M}\p{N}’'-]/u;
  if (r.startContainer instanceof Text) {
    let i = r.startOffset;
    while (i > 0 && letter.test(r.startContainer.data[i - 1] ?? '')) i--;
    r.setStart(r.startContainer, i);
  }
  if (r.endContainer instanceof Text && r.endOffset > 0) {
    let i = r.endOffset;
    if (letter.test(r.endContainer.data[i - 1] ?? '')) while (letter.test(r.endContainer.data[i] ?? '')) i++;
    r.setEnd(r.endContainer, i);
  }
  return r;
}

function selected(): { text: string; box: DOMRect; article: HTMLElement } | null {
  const s = window.getSelection();
  if (!s || s.isCollapsed || !s.rangeCount) return null;
  const range = s.getRangeAt(0);
  const node = range.commonAncestorContainer;
  const el = node instanceof Element ? node : node.parentElement;
  const article = el?.closest<HTMLElement>('[data-article]');
  if (!article || !el?.closest('.prose')) return null;
  const text = wholeWords(range).toString().replace(/\s+/g, ' ').trim();
  const words = text.split(' ').length;
  return words >= 3 && words <= 80 ? { text, box: range.getBoundingClientRect(), article } : null;
}

function place(): void {
  const pick = selected();
  if (!pick) {
    button?.remove();
    button = undefined;
    return;
  }
  if (!button) {
    button = document.createElement('button');
    button.type = 'button';
    button.className = 'quote';
    button.textContent = 'Copy with link';
    // Keep the selection alive while the button is pressed.
    button.addEventListener('pointerdown', (e) => e.preventDefault());
    button.addEventListener('click', async () => {
      const now = selected();
      if (!now || !button) return;
      const url = document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href ?? location.href;
      const ok = await copyText(`“${now.text}”\nS K Deeraj, “${now.article.dataset.title}”\n${url}#:~:text=${fragment(now.text)}`);
      button.textContent = ok ? 'Copied' : 'Could not copy';
    });
    document.body.append(button);
  }
  button.textContent = 'Copy with link';
  // Under the selection, clear of the phone's own menu, which sits above it.
  button.style.top = `${pick.box.bottom + window.scrollY + 12}px`;
  button.style.left = `${Math.min(Math.max(pick.box.left + pick.box.width / 2, 80), document.documentElement.clientWidth - 80)}px`;
}

let timer = 0;
document.addEventListener('selectionchange', () => {
  window.clearTimeout(timer);
  timer = window.setTimeout(place, 220);
});
onPage(place);
