/** Everything on /cv except papers, which come from publications.ts and are slotted in third. */
export interface CvEntry {
  title: string;
  when?: string;
  href?: string;
  /** Quiet line under the title: where, or with whom. */
  note?: string;
  text?: string;
}
export interface CvBlock {
  title: string;
  entries: CvEntry[];
}

export const cv: CvBlock[] = [
  {
    title: 'Education',
    entries: [
      {
        title: 'B.Tech, Artificial Intelligence',
        when: '2023 – 2027',
        note: 'Sardar Vallabhbhai National Institute of Technology (SVNIT), Surat',
      },
    ],
  },
  {
    title: 'Experience',
    entries: [
      {
        title: 'Lexsi Labs',
        when: 'Aug 2026 – now',
        href: 'https://lexsi.ai',
        note: 'Research intern, AI safety and multilinguality',
        text: 'I study how the safety behaviour of language models holds up, language by language, when their weights change. On SafeTune, the lab’s public library of LLM-safety methods, I check implementations against the original papers, ship the fixes and lead the multilingual suite.',
      },
      {
        title: 'IIT Madras',
        when: 'May – Jul 2026',
        href: 'https://wsai.iitm.ac.in',
        note: 'Research intern, Wadhwani School of Data Science & AI, with Dr. Saurav Prakash and Prof. B. Ravindran',
        text: 'Exact unlearning for federated, socially fair k-means: theory, proofs, code and experiments. Joint first author on the paper.',
      },
      {
        title: 'L&T Technology Services',
        when: 'Jul – Oct 2025',
        href: 'https://www.ltts.com',
        note: 'AI intern, multilingual LLMs',
        text: 'Document-level German–English translation of technical text, with LoRA adaptation and long-context scaling.',
      },
      {
        title: 'Pimic AI',
        when: 'May – Jun 2025',
        note: 'ML engineering intern',
        text: 'Compressed LLaMA-3 8B, Mistral 7B and Flan-T5 for NVIDIA Jetson: 60% less memory, 4× faster inference.',
      },
    ],
  },
  {
    title: 'Projects',
    entries: [
      { title: 'TAP-Detect', when: '2026', href: 'https://github.com/k25kar/TAP-Detect', note: 'Spotting AI-written text from how a model’s surprise settles. In progress.' },
      { title: 'PALACE', when: '2026', href: 'https://github.com/DeerajKarthik/Privacy-Aware-Lighting-and-Climate-Engine', note: 'Lighting and cooling that save energy without watching you.' },
      { title: 'MemoryOS', when: '2026', href: 'https://github.com/DeerajKarthik/MemoryOS', note: 'Long-term memory for LLM agents.' },
      { title: 'CrimeSys', when: '2025', href: 'https://github.com/DeerajKarthik/CrimeSys', note: 'Plain-English questions over a crime knowledge graph.' },
    ],
  },
  {
    title: 'Also',
    entries: [
      { title: 'Chief Designer and Senior Editor, Renesa', when: '2023 – now', href: 'https://www.renesasvnit.com', note: 'SVNIT’s media and publication house. A team of 30+.' },
      { title: 'Google DeepMind APAC Research Symposium', when: '2026', note: 'Selected, and presented my work.' },
      { title: 'First runner-up, Volkswagen i.Mobilothon', when: '2025', note: 'Out of 55,000+ teams.' },
      { title: 'Reviewer', when: '2026', note: 'IEEE TAI, WWW 2027, and Interp4Science at NeurIPS.' },
    ],
  },
  {
    title: 'Tools and languages',
    entries: [
      { title: 'Python, C++, CUDA, PyTorch, Hugging Face, vLLM, SLURM, Docker' },
      { title: 'English, Hindi, Gujarati, Marathi, Tamil, Nepali, French' },
    ],
  },
];
