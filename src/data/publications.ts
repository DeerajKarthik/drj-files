/**
 * Publications. Newest first. This one list drives /publications, the home page and the CV.
 *
 * To add a paper, copy an entry. Do NOT add the title of anything still under double-blind review:
 * this repository is public, so even a commented-out title is visible.
 */
import type { Motif } from '../utils/illustrations';

export interface Publication {
  id: string;
  title: string;
  /** Your own name is matched against `me` and set in bold. `*` marks equal contribution. */
  authors: string[];
  venue: string;
  /** Short state shown in a box: Published, Accepted, In revision, Preprint. */
  status: 'Published' | 'Accepted' | 'In revision' | 'Preprint';
  year: number;
  /** What it found, in a sentence or two. */
  short: string;
  /** The longer story: how it works and the number to remember. Shown when a reader asks for it. */
  long: string;
  motif: Motif;
  links: { label: string; href: string }[];
  bibtex: string;
  /** Show on the home page. */
  selected?: boolean;
}

export const me = 'S K Deeraj';

export const publications: Publication[] = [
  {
    id: 'nllb-de-en',
    title: 'Dataset Collection and Fine-Tuning of NLLB for German–English Translation',
    authors: ['S K Deeraj', 'Yash Ingle', 'Pruthwik Mishra'],
    venue: 'arXiv 2611.07797',
    status: 'Preprint',
    year: 2026,
    short: 'A cleaned German–English corpus and an NLLB fine-tune that fits on a consumer GPU.',
    long: 'We filtered OPUS Books from 45k German–English pairs down to the 25k worth training on, then fine-tuned NLLB-600M. That bought 3.4 BLEU over the base model. It plugs into an open-source translator that keeps PDF and Office layouts intact.',
    motif: 'book',
    links: [
      { label: 'arXiv', href: 'https://arxiv.org/abs/2611.07797' },
      { label: 'PDF', href: 'https://arxiv.org/pdf/2611.07797' },
      { label: 'Code', href: 'https://github.com/DeerajKarthik/paragraph_aligned_fine-tuning_NLLB' },
    ],
    bibtex: `@misc{deeraj2026nllb,
  title         = {Dataset Collection and Fine-Tuning of {NLLB} for {German--English} Translation},
  author        = {Deeraj, S K and Ingle, Yash and Mishra, Pruthwik},
  year          = {2026},
  eprint        = {2611.07797},
  archivePrefix = {arXiv},
  url           = {https://arxiv.org/abs/2611.07797}
}`,
  },
  {
    id: 'idsisa',
    title: 'IDSISA: Influence-Distilled Sharded Training for Efficient Machine Unlearning',
    authors: ['S K Deeraj', 'Sadhana Devarajan', 'Tanmoy Hazra', 'Anupam Shukla'],
    venue: 'IEEE Transactions on Artificial Intelligence',
    status: 'In revision',
    year: 2026,
    short: 'Shard the training data by influence, so that forgetting someone means retraining far less.',
    long: 'Sharded training makes deletion cheap only when a request lands in few shards. Grouping data by influence means a typical request touches 4–5 of 10 shards, where random sharding touches 8–9. Distillation then wins back the accuracy that sharding costs.',
    motif: 'cubes',
    links: [
      { label: 'arXiv', href: 'https://arxiv.org/abs/2611.06519' },
      { label: 'PDF', href: 'https://arxiv.org/pdf/2611.06519' },
    ],
    bibtex: `@misc{deeraj2026idsisa,
  title         = {{IDSISA}: Influence-Distilled Sharded Training for Efficient Machine Unlearning},
  author        = {Deeraj, S K and Devarajan, Sadhana and Hazra, Tanmoy and Shukla, Anupam},
  year          = {2026},
  eprint        = {2611.06519},
  archivePrefix = {arXiv},
  url           = {https://arxiv.org/abs/2611.06519}
}`,
    selected: true,
  },
  {
    id: 'fair-kmeans',
    title: 'Machine Unlearning for Federated Socially Fair k-Means Clustering',
    authors: ['Aravind Reddy*', 'S K Deeraj*', 'Mohd Wasif Raza*', 'Saurav Prakash'],
    venue: 'arXiv 2610.13717',
    status: 'Preprint',
    year: 2026,
    short: 'When an institution leaves a federated clustering, replay gives exactly the model retraining would.',
    long: 'We work out which parts of the computation survive a deletion, and prove that same-seed replay gives the same model as starting over. When a client leaves, initialisation is 35.8× faster, or 1.7–2.4× once fair refinement is counted. Deleting a single record gains much less, and the paper says so.',
    motif: 'clusters',
    links: [
      { label: 'arXiv', href: 'https://arxiv.org/abs/2610.13717' },
      { label: 'PDF', href: 'https://arxiv.org/pdf/2610.13717' },
      { label: 'Code', href: 'https://github.com/arareddy/mufsc' },
    ],
    bibtex: `@misc{reddy2026machine,
  title         = {Machine Unlearning for Federated Socially Fair k-Means Clustering},
  author        = {Reddy, Aravind and Deeraj, S K and Raza, Mohd Wasif and Prakash, Saurav},
  year          = {2026},
  eprint        = {2610.13717},
  archivePrefix = {arXiv},
  url           = {https://arxiv.org/abs/2610.13717}
}`,
    selected: true,
  },
  {
    id: 'gan-forensics',
    title: 'Forensic Detection of GAN-Generated Smart Grid Data: A Multi-Component Deep Learning Approach',
    authors: ['S K Deeraj', 'Rahul Dixit'],
    venue: 'ICDSNE 2026',
    status: 'Accepted',
    year: 2026,
    short: 'Synthetic smart-meter data leaves fingerprints, and most of them are in the frequency domain.',
    long: 'A GAN trained on a hundred real households can invent two thousand believable ones. The fakes repeat their daily patterns and miss energy that real homes have. With 102 forensic features, the detector reaches 98.7% accuracy.',
    motif: 'pylon',
    links: [],
    bibtex: `@inproceedings{deeraj2026forensic,
  title     = {Forensic Detection of {GAN}-Generated Smart Grid Data: A Multi-Component Deep Learning Approach},
  author    = {Deeraj, S K and Dixit, Rahul},
  booktitle = {Proceedings of the Fourth International Conference on Data Science and Network Engineering (ICDSNE 2026)},
  year      = {2026},
  note      = {To appear}
}`,
  },
  {
    id: 'rlver',
    title: 'Can You Break RLVER? Probing Adversarial Robustness of RL-Trained Empathetic Agents',
    authors: ['S K Deeraj*', 'Sadhana Devarajan*', 'Krishna Mehra', 'Sudhakar Mishra'],
    venue: 'arXiv 2605.07138',
    status: 'Preprint',
    year: 2026,
    short: 'RL makes empathetic agents respond better under pressure. It does not make them read you better.',
    long: 'We set six kinds of deliberately difficult user on an agent trained with emotional rewards, over 480 dialogues. It scores 0.963 where the untuned model gets 0.761, and never collapses. Its sense of what the user feels is statistically no better than before training.',
    motif: 'waves',
    links: [
      { label: 'arXiv', href: 'https://arxiv.org/abs/2605.07138' },
      { label: 'PDF', href: 'https://arxiv.org/pdf/2605.07138' },
    ],
    bibtex: `@misc{deeraj2026rlver,
  title         = {Can You Break {RLVER}? Probing Adversarial Robustness of {RL}-Trained Empathetic Agents},
  author        = {Deeraj, S K and Devarajan, Sadhana and Mehra, Krishna and Mishra, Sudhakar},
  year          = {2026},
  eprint        = {2605.07138},
  archivePrefix = {arXiv},
  url           = {https://arxiv.org/abs/2605.07138}
}`,
    selected: true,
  },
  {
    id: 'goodmen',
    title: 'goodmen @ L-MT Shared Task: A Comparative Study of Neural Models for English-Hindi Legal Machine Translation',
    authors: ['S K Deeraj', 'Karthik Suryanarayanan', 'Yash Ingle', 'Pruthwik Mishra'],
    venue: 'JUST-NLP Workshop @ IJCNLP-AACL 2025',
    status: 'Published',
    year: 2025,
    short: 'Four translation systems go to court. The one raised on Indian legal text wins.',
    long: 'We compared four multilingual and Indic models on English–Hindi court text, two of them fine-tuned on the task’s corpus. The best reached 0.48 BLEU and third place, and human readers agreed it kept the register of a judgment better.',
    motif: 'scales',
    links: [
      { label: 'ACL Anthology', href: 'https://aclanthology.org/2025.justnlp-main.13/' },
      { label: 'PDF', href: 'https://aclanthology.org/2025.justnlp-main.13.pdf' },
      { label: 'Model', href: 'https://github.com/DeerajKarthik/InLegalTrans_Finetuned_JustNLP2025' },
    ],
    bibtex: `@inproceedings{k-etal-2025-goodmen,
  title     = {goodmen @ {L}-{MT} Shared Task: A Comparative Study of Neural Models for {E}nglish-{H}indi Legal Machine Translation},
  author    = {K, Deeraj S and Suryanarayanan, Karthik and Ingle, Yash and Mishra, Pruthwik},
  booktitle = {Proceedings of the 1st Workshop on NLP for Empowering Justice (JUST-NLP 2025)},
  month     = dec,
  year      = {2025},
  address   = {Mumbai, India},
  publisher = {Association for Computational Linguistics},
  pages     = {127--132},
  doi       = {10.18653/v1/2025.justnlp-main.13},
  url       = {https://aclanthology.org/2025.justnlp-main.13/}
}`,
  },
];

export const footnote = '* Equal contribution. A couple more are under review.';
