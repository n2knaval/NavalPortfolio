/**
 * Calculate years of experience dynamically
 * Career started: June 2006
 */
export function getYearsOfExperience(): number {
  const startDate = new Date(2006, 5, 1); // June 2006
  const today = new Date();
  
  let years = today.getFullYear() - startDate.getFullYear();
  const monthDiff = today.getMonth() - startDate.getMonth();
  
  // If we haven't reached the anniversary month yet this year, subtract 1
  if (monthDiff < 0) {
    years--;
  }
  
  return years;
}

/**
 * Timeline data with company information and leadership roles
 */
export interface TimelineStage {
  id: number;
  company: string;
  logoPath?: string;
  logoUrl?: string;
  title: string;
  subtitle: string;
  period: string;
  description: string;
  roles: Array<{
    position: string;
    startYear: number;
    endYear?: number;
  }>;
  expertise: string;
  impact: string;
  gradient: string;
}

import gameloftLogo from "@assets/gameloft_1773221256285.png";
import qentelloLogo from "@assets/qentelli-original_1773221256285.webp";
import encoraLogo from "@assets/encora-logo-square_1773221256286.png";
import twistMobileLogo from "@assets/image_1773221425397.png";

export const timelineData: TimelineStage[] = [
  {
    id: 1,
    company: "Gameloft",
    logoUrl: gameloftLogo,
    title: "The Creative Foundation",
    subtitle: "B2C & Gaming (2006-2013)",
    period: "2006 - 2013",
    description:
      "Started my career at Gameloft, one of the world's leading mobile game developers. Developed HD mobile and iPad games, eSports applications, and immersive gaming experiences — reaching millions of users globally.",
    roles: [
      {
        position: "Game Tester",
        startYear: 2006,
        endYear: 2007,
      },
      {
        position: "QA Lead",
        startYear: 2007,
        endYear: 2012,
      },
      {
        position: "QA Manager",
        startYear: 2012,
        endYear: 2013,
      },
    ],
    expertise: "Quality assurance, game testing, consumer behavior, engagement loops",
    impact: "Created immersive gaming experiences for mass audiences across platforms",
    gradient: "from-[#6C63FF] to-[#00E0FF]",
  },
  {
    id: 2,
    company: "Twist Mobile India Pvt. Ltd.",
    logoUrl: twistMobileLogo,
    title: "The Scaling Innovator",
    subtitle: "B2C & Gaming (2013-2019)",
    period: "2013 - 2019",
    description:
      "Joined Twist Mobile India as a Game Producer, leading game development and product strategy. Progressed to Product Head, overseeing B2C applications and digital products with a focus on user engagement and product-market fit.",
    roles: [
      {
        position: "Game Producer",
        startYear: 2013,
        endYear: 2017,
      },
      {
        position: "Product Head (B2C)",
        startYear: 2017,
        endYear: 2019,
      },
    ],
    expertise: "Product leadership, B2C strategy, game production, user engagement design",
    impact: "Led multiple successful B2C product launches and scaled user base significantly",
    gradient: "from-[#00E0FF] to-[#6C63FF]",
  },
  {
    id: 3,
    company: "Encora & Google",
    logoUrl: encoraLogo,
    title: "The Problem-Solver",
    subtitle: "Enterprise & Fintech (2019-2021)",
    period: "2019 - 2021",
    description:
      "Transitioned to enterprise solutions as Project Manager at Encora and Google. Worked on GPay India product, building scalable payment infrastructure and automation platforms for financial services.",
    roles: [
      {
        position: "Project Manager",
        startYear: 2019,
        endYear: 2021,
      },
    ],
    expertise: "Enterprise architecture, fintech platforms, payment systems, project management",
    impact: "Delivered GPay India product features impacting millions of transactions",
    gradient: "from-[#0B1B32] to-[#00E0FF]",
  },
  {
    id: 4,
    company: "Qentelli",
    logoUrl: qentelloLogo,
    title: "The Strategist",
    subtitle: "Enterprise AI & Governance (2021-Present)",
    period: "2021 - Present",
    description:
      "As Senior Product Manager at Qentelli, I lead the development of AI-powered governance automation and risk intelligence tools like TED — integrating 50+ enterprise systems to streamline decision-making and ensure compliance.",
    roles: [
      {
        position: "Senior Product Manager",
        startYear: 2021,
      },
    ],
    expertise: "Strategy, enterprise AI, governance automation, compliance, executive outcomes",
    impact: "60% reduction in governance time, 80% faster insights, AI-driven compliance",
    gradient: "from-[#6C63FF] to-[#0B1B32]",
  },
];
