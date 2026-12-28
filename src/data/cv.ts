/**
 * The CV. /cv and public/SK-Deeraj-CV.pdf are both made from this file, plus the papers in publications.ts.
 * After editing, run `npm run cv` (needs pdflatex) and commit the PDF.
 *
 * `**bold**` works in points, interests and notes. This repository is public: no phone number, and no
 * titles of papers under double-blind review.
 */
export interface Role {
  org: string;
  place: string;
  role: string;
  when: string;
  href?: string;
  points?: string[];
}

export const education: Role[] = [
  {
    org: 'National Institute of Technology, Surat (SVNIT)',
    place: 'Surat, India',
    role: 'B.Tech in Artificial Intelligence; CGPA: 7.94/10',
    when: 'Aug. 2023 – Apr. 2027',
    href: 'https://www.svnit.ac.in',
  },
];

export const interests =
  '**Reliability of machine learning under model change**: predicting, explaining and certifying which learned behaviors and deletions survive fine-tuning, compression and unlearning, with worst-group guarantees across subpopulations. **Machine unlearning** (exact and approximate), **safety under fine-tuning and weight perturbation**, **fairness and worst-group objectives**, **learning dynamics of RL post-training**.';

/** Ids from publications.ts, in CV order. */
export const paperOrder = ['fair-kmeans', 'idsisa', 'rlver', 'goodmen', 'gan-forensics', 'nllb-de-en'];

export const research: Role[] = [
  {
    org: 'Lexsi Labs',
    place: 'India',
    role: 'Research Intern, AI Safety (SafeTune)',
    when: 'Aug. 2026 – Present',
    href: 'https://lexsi.ai',
    points: [
      '**Safety under weight change**: theory and experiments on how a learned behavior degrades, language by language, when a model’s weights change, and on forecasting it in advance. Under double-blind review.',
      '**Evaluation reliability**: built the guards the measurements rest on, with multi-direction stability checks, a per-language coherence check and two-judge validation.',
      '**SafeTune** (Lexsi’s public safety library): audited **~75 published methods** against their papers and code; leading the multilingual audit of all **124**.',
    ],
  },
  {
    org: 'Wadhwani School of Data Science & AI (WSAI), IIT Madras',
    place: 'Chennai, India',
    role: 'Research Intern, w/ Dr. Saurav Prakash & Prof. B. Ravindran',
    when: 'May 2026 – Jul. 2026',
    href: 'https://wsai.iitm.ac.in',
    points: [
      '**Co-first author, end to end** (theory, proofs, architecture, code, experiments) on **exact unlearning of federated socially fair k-means**, a minimax worst-group objective.',
      '**Method and theory**: designed **per-client, per-group sufficient statistics** that keep unaffected clients valid after a deletion, with seed replay reproducing retraining exactly. The initialization guarantee is independent of clients’ group proportions.',
      '**System and experiments**: server-side fair-center aggregation, IID and Dirichlet non-IID splits, and convergence studies across datasets and k. Whole-client deletion is **35.8×** faster than retraining at initialization (2.4× and 1.7× with 1 and 2 refinement rounds).',
    ],
  },
  {
    org: 'Independent Research (sole author)',
    place: 'Surat, India',
    role: 'Unlearning audits and RL post-training theory',
    when: 'Oct. 2026 – Present',
    points: ['How well unlearning audits hold up once a model keeps being retrained, and the learning dynamics of RL post-training. Under double-blind review.'],
  },
  {
    org: 'SVNIT Surat, Undergraduate Research',
    place: 'Surat, India',
    role: 'w/ Dr. Tanmoy Hazra, Dr. Anupam Shukla, Dr. Pruthwik Mishra',
    when: '2024 – 2026',
    points: [
      '**IDSISA** (corresponding author): cheaper exact unlearning through **influence-based sharding**, plus cross-shard **influence distillation** to recover the accuracy that isolation costs. A closure-based cascading rule keeps deletion **exact under any sequence of requests**. Selective forgetting **14–91%** better than SISA, utility retention up to **50%** better in relative terms.',
      '**Robustness of RL-trained agents**: an adversarial-user benchmark for empathetic agents. Training improved how they respond under pressure, but not how well they track what the user feels.',
      '**TAP-Detect** (DeBERTa-v3 with a temporal-perplexity Volatility Decay Ratio, in progress), GAN forensics for smart-grid data, and neural MT (JUST-NLP 2025; NLLB German–English).',
    ],
  },
];

export const industry: Role[] = [
  {
    org: 'L&T Technology Services',
    place: 'India',
    role: 'AI Intern, Multilingual LLMs',
    when: 'Jul. 2025 – Oct. 2025',
    href: 'https://www.ltts.com',
    points: ['Domain-adapted multilingual LLMs with **LoRA/QLoRA** for technical documents, with back-translation validation for cross-lingual consistency.'],
  },
  {
    org: 'Pimic AI',
    place: 'India',
    role: 'ML Engineering Intern',
    when: 'May 2025 – Jun. 2025',
    points: ['Compressed LLaMA-3 8B, Mistral 7B and Flan-T5 for NVIDIA Jetson (LoRA **60%** less memory, INT8 **4×** faster) and **measured behavioral drift per compression level**.'],
  },
];

export const honors: { title: string; note: string }[] = [
  { title: 'Google DeepMind APAC Research Symposium 2026', note: 'Selected presenter' },
  { title: 'Reviewer', note: 'IEEE Transactions on Artificial Intelligence; WWW 2027; NeurIPS Interp4Science Workshop' },
  { title: 'WSAI IIT Madras Annual Research Showcase 2026', note: 'Selected lightning-talk presenter' },
  { title: 'JUST-NLP 2025 Legal MT Shared Task (IJCNLP-AACL)', note: '3rd place' },
  { title: 'Volkswagen iMobilothon ’25', note: 'First Runner-Up of **55,000+** teams' },
  { title: 'Renesa, SVNIT’s media house', note: 'Chief Designer & Senior Editor (2023–present); lead 30+ members' },
];

export const skills: { label: string; items: string }[] = [
  { label: 'Theory & Statistics', items: 'latent-variable models, asymptotic and minimax analysis, proofs, survival analysis, bootstrap' },
  { label: 'ML Research', items: 'exact / approximate unlearning, federated learning, worst-group fairness, fine-tuning safety, GRPO / RLVR, interpretability' },
  { label: 'Tools', items: 'Python, C/C++, CUDA, PyTorch, Hugging Face, PEFT, vLLM, DeepSpeed, Opacus, SLURM, W&B' },
  { label: 'Natural Languages', items: 'English, Hindi, Gujarati, Tamil, Marathi, Nepali, French' },
];
