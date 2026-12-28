/**
 * What the site remembers about a reader. It lives in their browser and nowhere else.
 * /small-print shows all of it and can delete it.
 */
export interface Reading {
  title: string;
  /** 0 to 1. */
  at: number;
  /** Index of the paragraph they stopped at. */
  block: number;
  done?: boolean;
}
type Shelf = Record<string, Reading>;

const KEY = 'reading';

export function shelf(): Shelf {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(KEY) ?? '{}');
    return value && typeof value === 'object' ? (value as Shelf) : {};
  } catch {
    return {};
  }
}

export function remember(slug: string, reading: Reading): void {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...shelf(), [slug]: reading }));
  } catch {
    /* storage unavailable: nothing is remembered */
  }
}

export function recall(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

/** Everything this origin has stored, as sorted [key, value] pairs. */
export function everything(): [string, string][] {
  try {
    return [localStorage, sessionStorage]
      .flatMap((s) => Object.keys(s).map((k): [string, string] => [k, s.getItem(k) ?? '']))
      .sort(([a], [b]) => a.localeCompare(b));
  } catch {
    return [];
  }
}

export function forgetEverything(): void {
  try {
    localStorage.clear();
    sessionStorage.clear();
  } catch {
    /* nothing was stored */
  }
}
