export interface News { date: string; title: string; description?: string; link?: string; }

export const newsData: News[] = [
  {
    date: "November 13, 2026",
    title: "Passed my PhD preliminary exam at the University of Pittsburgh",
  },
  {
    date: "October 2026",
    title: "Three papers accepted at SPIE Medical Imaging 2027, two 1st author papers and one 2nd author paper",
  },
  { date: "August 2025", title: "Started my Ph.D. at the University of Pittsburgh", description: "I joined the Intelligent Systems program to work on multimodal healthcare data, advised by Dr. Shandong Wu." },
  { date: "April 2025", title: "Paper accepted at IntelliSys 2025", description: "Our work on automated feedback loops for protecting generative-AI text simplification from information loss was accepted at the Intelligent Systems Conference.", link: "https://arxiv.org/pdf/2505.16172" },
  { date: "August 2023", title: "Started my M.S. at the University of Arizona", description: "I joined the Information Science: Machine Learning program and later conducted NLP research in the Deep Target NLP research group, advised by Dr. Gondy Leroy." },
];
