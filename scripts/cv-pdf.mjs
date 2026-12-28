/**
 * Typeset public/SK-Deeraj-CV.pdf from src/data/cv.ts and publications.ts. Needs pdflatex.
 * Run `npm run cv`, then commit the PDF.
 */
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'esbuild';

const dir = mkdtempSync(join(tmpdir(), 'cv-'));
const load = async (name) => {
  const outfile = join(dir, `${name}.mjs`);
  await build({ entryPoints: [`src/data/${name}.ts`], bundle: true, format: 'esm', outfile, logLevel: 'error' });
  return import(pathToFileURL(outfile).href);
};
const cv = await load('cv');
const { publications, me } = await load('publications');

const esc = (s) =>
  s
    .replace(/[\\{}]/g, '')
    .replace(/[&%$#_]/g, '\\$&')
    .replace(/~/g, '$\\sim$')
    .replace(/×/g, '$\\times$')
    .replace(/–/g, '--')
    .replace(/[’‘]/g, "'")
    .replace(/\bk-means\b/gi, (m) => `$k$-${m.slice(2)}`)
    .replace(/(Dr|Prof|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Oct|Nov|Dec|w\/ Dr)\. /g, '$1.\\ ');
const tex = (s) => s.split('**').map((p, i) => (i % 2 ? `\\textbf{${esc(p)}}` : esc(p))).join('');

const heading = (r) =>
  `\\resumeSubheading{${esc(r.org)}}{${esc(r.place)}}{${esc(r.role)}}{${esc(r.when)}}` +
  (r.points ? `\n\\resumeItemListStart\n${r.points.map((p) => `\\resumeItem{${tex(p)}}`).join('\n')}\n\\resumeItemListEnd` : '');
const roles = (list) => `\\resumeSubHeadingListStart\n${list.map(heading).join('\n')}\n\\resumeSubHeadingListEnd`;

/** "Saurav Prakash*" -> "S. Prakash$^{*}$"; your own name is underlined in full. */
const author = (name) => {
  const star = name.endsWith('*') ? '$^{*}$' : '';
  const plain = name.replace('*', '');
  if (plain === me) return `\\underline{${me}}${star}`;
  const words = plain.split(' ');
  return `${words.slice(0, -1).map((w) => `${w[0]}.\\ `).join('')}${words.at(-1)}${star}`;
};
const paper = (id) => {
  const p = publications.find((x) => x.id === id);
  if (!p) throw new Error(`Unknown paper: ${id}`);
  const link = p.links[0];
  const arxiv = link?.href.match(/arxiv\.org\/abs\/(.+)$/)?.[1];
  const venue = p.venue.startsWith('arXiv') ? '\\textit{Preprint}' : `\\textit{${esc(p.venue)}} -- ${p.status}`;
  const ref = link ? ` $\\cdot$ \\href{${link.href}}{\\underline{${arxiv ? `arXiv:${arxiv}` : esc(link.label)}}}` : '';
  return `\\small\\item \\textbf{${esc(p.title)}} \\\\ ${p.authors.map(author).join(', ')} $\\cdot$ ${venue}${ref}`;
};
const lines = (rows) =>
  `\\begin{itemize}[leftmargin=0.15in, label={}]\n\\small{\\item{\n${rows.join(' \\\\\n')}\n}}\n\\end{itemize}`;

const body = String.raw`
\section{Education}
${roles(cv.education)}
\section{Research Interests}
\small{${tex(cv.interests)}}
\normalsize
\section{Publications}
\begin{itemize}[leftmargin=0.15in, label={}, itemsep=2pt, parsep=0pt, topsep=2pt]\raggedright\hyphenpenalty=10000
${cv.paperOrder.map(paper).join('\n')}
\end{itemize}
\vspace{-3pt}{\footnotesize \hspace{0.15in}$^{*}$Equal contribution, co-first author.}
\normalsize
\section{Research Experience}
${roles(cv.research)}
\section{Industry Experience}
${roles(cv.industry)}
\section{Honors, Service \& Leadership}
${lines(cv.honors.map((h) => `\\textbf{${esc(h.title)}} -- ${tex(h.note)}`))}
\section{Technical Skills}
${lines(cv.skills.map((s) => `\\textbf{${esc(s.label)}}: ${esc(s.items)}`))}
\end{document}
`;
writeFileSync(join(dir, 'cv.tex'), readFileSync('scripts/cv-preamble.tex', 'utf8') + body);
for (let i = 0; i < 2; i++) {
  try {
    execFileSync('pdflatex', ['-interaction=nonstopmode', '-halt-on-error', 'cv.tex'], { cwd: dir, stdio: 'pipe' });
  } catch (error) {
    throw new Error(`pdflatex failed:\n${String(error.stdout ?? error).slice(-1500)}`);
  }
}
copyFileSync(join(dir, 'cv.pdf'), 'public/SK-Deeraj-CV.pdf');
console.log('Wrote public/SK-Deeraj-CV.pdf');
