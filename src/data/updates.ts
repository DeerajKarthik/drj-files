/** Updates, newest first. The top three show on the home page, all of them on /updates.
 *  `date` is YYYY-MM-DD, or YYYY-MM or YYYY when that is all that matters. */
export interface Update {
  date: string;
  text: string;
  href?: string;
}

export const updates: Update[] = [
  {
    date: '2026-12-28',
    text: 'This site got a front page. The blog is where it always was.',
    href: '/',
  },
  {
    date: '2026-11-06',
    text: 'New preprint on German–English translation with NLLB, code included.',
    href: 'https://arxiv.org/abs/2611.07797',
  },
  {
    date: '2026-11-04',
    text: 'IDSISA is on arXiv, while it goes through revision at IEEE TAI.',
    href: 'https://arxiv.org/abs/2611.06519',
  },
  {
    date: '2026-10-29',
    text: 'Presented at the Google DeepMind APAC Research Symposium in Bengaluru.',
  },
  {
    date: '2026-10-11',
    text: "Deeraj’s Notebook went live.",
    href: '/writing',
  },
  {
    date: '2026-10-09',
    text: 'Our paper on unlearning for fair k-means is on arXiv.',
    href: 'https://arxiv.org/abs/2610.13717',
  },
  {
    date: '2026-10-08',
    text: 'Wrote down where I stand on multilingual unlearning.',
    href: '/writing/multilingual-unlearning-position',
  },
  {
    date: '2026-08-05',
    text: 'Joined Lexsi Labs.',
    href: 'https://lexsi.ai',
  },
  {
    date: '2026-05-18',
    text: 'Smart-grid forensics paper accepted at ICDSNE.',
    href: '/publications#gan-forensics',
  },
  {
    date: '2026-05-08',
    text: 'Can You Break RLVER? is on arXiv.',
    href: 'https://arxiv.org/abs/2605.07138',
  },
  {
    date: '2026-05',
    text: 'Started a summer at IIT Madras.',
  },
  {
    date: '2025-12',
    text: 'First paper out. Third place in the JUST-NLP legal translation task.',
    href: 'https://aclanthology.org/2025.justnlp-main.13/',
  },
  {
    date: '2025',
    text: 'First runner-up at Volkswagen i.Mobilothon.',
  },
  {
    date: '2025-07',
    text: 'Joined L&T Technology Services as an AI intern.',
  },
  {
    date: '2025-05',
    text: 'First internship, at Pimic AI.',
  },
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** '2026-11-06' -> 'Nov 2026', '2025' -> '2025'. */
export function updateMonth(date: string): string {
  const [year, month] = date.split('-');
  return month ? `${MONTHS[Number(month) - 1]} ${year}` : (year ?? '');
}
