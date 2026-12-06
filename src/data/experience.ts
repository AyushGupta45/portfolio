interface ExperienceEntry {
  role: string;
  company: string;
  companyUrl?: string;
  period: string;
  current: boolean;
  points: string[];
}

/* Newest first. The first entry marked `current: true` feeds the Trainer Profile. */
export const experience: ExperienceEntry[] = [
  {
    role: "Systems Engineer",
    company: "Tata Consultancy Services",
    companyUrl: "https://www.tcs.com",
    period: "Jun 2026 — Present",
    current: true,
    points: [
      "Currently working as a Systems Engineer at Tata Consultancy Services, with a focus on developing expertise in full-stack development, AI systems and backend architecture.",
    ],
  },
  {
    role: "Freelance Developer",
    company: "Self-employed",
    period: "2023–2025",
    current: false,
    points: [
      "Worked independently on freelance projects across backend development, full-stack web development and machine learning.",
    ],
  },
];
