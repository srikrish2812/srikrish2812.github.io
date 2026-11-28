export interface Publication {
  year: string; conference: string; title: string; authors: string[]; paperUrl?: string;
  codeUrl?: string; bibtex?: string; tldr?: string; imageUrl?: string; award?: string;
}

export const portfolioAuthorName = "Abhay Kumara Sri Krishna Nandiraju";

export const publicationData: Publication[] = [
  {
    year: "2027",
    conference: "SPIE Medical Imaging",
    title: "Explainable Design of Multimodal Fusion through Information-Decomposition for Breast Cancer Recurrence Prediction using DCE-MRI and Mammography",
    authors: [portfolioAuthorName, "Dooman Arefan", "Jules H. Sumkin", "Shandong Wu"],
  },
  {
    year: "2027",
    conference: "SPIE Medical Imaging",
    title: "Temporal Fusion and Encoder Adaptation Interact for Breast Cancer Recurrence Risk Prediction using Multiphase Breast DCE-MRI",
    authors: [portfolioAuthorName, "Dooman Arefan", "Shandong Wu"],
  },
  {
    year: "2027",
    conference: "SPIE Medical Imaging",
    title: "Foundation Models for Multimodal Prediction of Recurrence Risk on Breast Cancer Patients Underwent Endocrine Therapy",
    authors: ["Liwen Tian", portfolioAuthorName, "Jonah Belback", "Dooman Arefan", "Shandong Wu"],
  },
  {
    year: "2025",
    conference: "Intelligent Systems Conference (IntelliSys)",
    title: "Automated Feedback Loops to Protect Text Simplification with Generative AI from Information Loss",
    authors: [portfolioAuthorName, "Gondy Leroy", "David Kauchak", "Arif Ahmed"],
    paperUrl: "https://arxiv.org/pdf/2505.16172",
    tldr: "An automated feedback-loop framework that identifies and restores missing biomedical information in generative-AI text simplification.",
  },
];
