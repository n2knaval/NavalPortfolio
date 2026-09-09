import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, ExternalLink, Brain, Rocket, Gamepad2, Landmark, FlaskConical, Users } from "lucide-react";
import { useLocation } from "wouter";
import Navbar from "@/components/Navbar";

const projects = [
  {
    id: "vibe-mentors",
    title: "Vibe Mentors",
    tagline: "AI-Powered Mentorship Platform",
    description:
      "Vibe Mentors is an AI-driven platform that connects aspiring product managers and tech professionals with experienced mentors. Leveraging intelligent matching, structured goal-setting, and real-time progress tracking, it creates meaningful mentorship relationships at scale.",
    tags: ["AI/ML", "B2C", "EdTech", "Product Strategy"],
    status: "Active",
    icon: Users,
    color: "#6C63FF",
    highlights: [
      "AI-based mentor-mentee matching engine",
      "Structured mentorship roadmaps & milestones",
      "Real-time session scheduling & tracking",
      "Community-driven knowledge sharing",
    ],
  },
  {
    id: "ted-governance",
    title: "TED – AI Governance Platform",
    tagline: "Enterprise AI Governance & Compliance Suite",
    description:
      "AI-powered governance automation platform integrating 50+ enterprise systems to streamline decision-making, automate compliance workflows, and ensure regulatory adherence at scale.",
    tags: ["AI/ML", "B2B", "Enterprise", "Compliance"],
    status: "Shipped",
    icon: Brain,
    color: "#00E0FF",
    highlights: [
      "60% reduction in governance processing time",
      "80% faster executive insights",
      "50+ enterprise system integrations",
      "AI-driven compliance automation",
    ],
  },
  {
    id: "automagiq",
    title: "autoMagiQ",
    tagline: "No-Code AI Test Automation Platform",
    description:
      "A no-code AI test automation platform that empowers business users to create, manage, and run automated tests and analytics workflows without any coding expertise.",
    tags: ["AI/ML", "B2B", "No-Code", "QA Automation"],
    status: "Shipped",
    icon: FlaskConical,
    color: "#6C63FF",
    highlights: [
      "75% reduction in QA efforts",
      "Zero coding required",
      "Self-service test creation for business users",
      "Intelligent test case generation",
    ],
  },
  {
    id: "fintech-lending",
    title: "FinTech B2B Lending Platform",
    tagline: "Digital Loan Management Suite",
    description:
      "Comprehensive FinTech suite enabling real estate lenders to manage loan eligibility, underwriting, onboarding, and disbursement through a secure and compliant digital platform.",
    tags: ["FinTech", "B2B", "Lending", "Compliance"],
    status: "Shipped",
    icon: Landmark,
    color: "#00E0FF",
    highlights: [
      "Loan pricing & eligibility engine",
      "Secure borrower data workflows",
      "Automated compliance & documentation",
      "End-to-end digital disbursement",
    ],
  },
  {
    id: "flexcount",
    title: "FlexCount – Inventory Auditing",
    tagline: "AI-Powered Retail Inventory Intelligence",
    description:
      "AI-powered inventory auditing platform for retail enterprises, reducing manual effort and improving accuracy through intelligent automation and real-time tracking.",
    tags: ["AI/ML", "B2B", "Retail", "Automation"],
    status: "Shipped",
    icon: Rocket,
    color: "#6C63FF",
    highlights: [
      "85% reduction in audit time",
      "99.9% inventory accuracy rate",
      "Real-time inventory tracking",
      "Enterprise retail integrations",
    ],
  },
  {
    id: "vr-esports",
    title: "VR & eSports Applications",
    tagline: "Immersive Gaming Experiences",
    description:
      "Immersive VR and eSports platforms with motion interaction and real-time performance, delivering engaging multiplayer experiences for 100K+ active users.",
    tags: ["Gaming", "VR", "eSports", "Real-time"],
    status: "Shipped",
    icon: Gamepad2,
    color: "#00E0FF",
    highlights: [
      "100K+ active users",
      "Immersive VR experiences with motion tracking",
      "Real-time multiplayer architecture",
      "Cross-platform eSports tournaments",
    ],
  },
];

const statusColor: Record<string, string> = {
  Active: "bg-green-500/20 text-green-400 border-green-500/30",
  Shipped: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  "In Progress": "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
};

export default function ProjectsPage() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-24 pb-16 px-4 md:px-8">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-10"
          >
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/")}
              className="mb-6 gap-2 text-muted-foreground"
              data-testid="button-back-home"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>

            <h1 className="font-heading font-bold text-3xl md:text-5xl text-foreground mb-4">
              My{" "}
              <span className="bg-gradient-to-r from-[#6C63FF] to-[#00E0FF] bg-clip-text text-transparent">
                Projects
              </span>
            </h1>
            <p className="text-muted-foreground text-lg max-w-2xl">
              A collection of products I've built, shaped, and shipped — spanning AI platforms, FinTech, enterprise automation, and gaming experiences.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project, index) => {
              const Icon = project.icon;
              return (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  data-testid={`card-project-${project.id}`}
                  className="bg-card border border-border rounded-lg p-6 hover-elevate flex flex-col gap-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="p-2 rounded-lg flex-shrink-0"
                        style={{ backgroundColor: `${project.color}20` }}
                      >
                        <Icon className="h-5 w-5" style={{ color: project.color }} />
                      </div>
                      <div>
                        <h2 className="font-heading font-bold text-base text-foreground leading-snug">
                          {project.title}
                        </h2>
                        <p className="text-xs text-muted-foreground">{project.tagline}</p>
                      </div>
                    </div>
                    <span
                      className={`text-xs font-semibold px-2 py-1 rounded-md border flex-shrink-0 ${statusColor[project.status] ?? ""}`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>

                  <ul className="space-y-1.5">
                    {project.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-foreground">
                        <span
                          className="mt-1 h-1.5 w-1.5 rounded-full flex-shrink-0"
                          style={{ backgroundColor: project.color }}
                        />
                        {h}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 mt-auto pt-2 border-t border-border">
                    {project.tags.map(tag => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-12 text-center"
          >
            <p className="text-muted-foreground text-sm">
              More projects being added continuously. Check back often.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
