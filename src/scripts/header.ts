import { onPage, qsa } from './lifecycle';

/** The header is persisted across navigations, so refresh the current-page marker by hand. */
onPage(() => {
  const path = (p: string): string => (p.length > 1 ? p.replace(/\/$/, '') : p);
  const here = path(location.pathname);
  for (const link of qsa<HTMLAnchorElement>('[data-nav-link]')) {
    const targets = [path(link.pathname), ...(link.dataset.also?.split(' ').map(path) ?? [])];
    if (targets.some((t) => here === t || here.startsWith(`${t}/`))) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
});
