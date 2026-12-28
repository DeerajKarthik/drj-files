/** Tap the greeting to hear it in the next language I read. */
const greetings = [
  ['en', 'Hey', 'English'],
  ['hi', 'नमस्ते', 'Hindi'],
  ['gu', 'કેમ છો', 'Gujarati'],
  ['mr', 'नमस्कार', 'Marathi'],
  ['ta', 'வணக்கம்', 'Tamil'],
  ['ne', 'नमस्ते', 'Nepali'],
  ['fr', 'Salut', 'French'],
] as const;

document.addEventListener('click', (event) => {
  const button = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-hello]') : null;
  if (!button) return;
  const at = (Number(button.dataset.hello) + 1) % greetings.length;
  const next = greetings[at];
  if (!next) return;
  button.dataset.hello = String(at);
  button.lang = next[0];
  button.textContent = next[1];
  const label = document.querySelector('[data-hello-label]');
  if (label) label.textContent = next[2];
});
