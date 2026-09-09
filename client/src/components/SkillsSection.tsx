import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Compass,
  Users,
  Handshake,
  ShieldCheck,
  Rocket,
  BarChart3,
} from "lucide-react";

interface SkillGroup {
  title: string;
  icon: typeof Compass;
  gradient: string;
  skills: string[];
}

const skillGroups: SkillGroup[] = [
  {
    title: "Product Strategy & Vision",
    icon: Compass,
    gradient: "from-[#6C63FF] to-[#00E0FF]",
    skills: [
      "Product vision & roadmapping",
      "Portfolio prioritization",
      "OKRs & outcome ownership",
      "Market & competitive analysis",
      "Business case development",
    ],
  },
  {
    title: "Team Leadership",
    icon: Users,
    gradient: "from-[#00E0FF] to-[#6C63FF]",
    skills: [
      "Cross-functional team leadership",
      "Coaching & mentoring",
      "Hiring & team building",
      "Agile / Scrum facilitation",
      "Conflict resolution",
    ],
  },
  {
    title: "Stakeholder Management",
    icon: Handshake,
    gradient: "from-[#0B1B32] to-[#00E0FF]",
    skills: [
      "C-suite & executive alignment",
      "Client & partner relationships",
      "Negotiation & influence",
      "Storytelling & presentations",
      "Expectation management",
    ],
  },
  {
    title: "Enterprise AI & Governance",
    icon: ShieldCheck,
    gradient: "from-[#6C63FF] to-[#0B1B32]",
    skills: [
      "AI product strategy",
      "Governance & compliance frameworks",
      "Risk intelligence",
      "Responsible AI & data ethics",
      "Enterprise system integration",
    ],
  },
  {
    title: "Execution & Delivery",
    icon: Rocket,
    gradient: "from-[#00E0FF] to-[#0B1B32]",
    skills: [
      "0 → 1 product delivery",
      "Go-to-market planning",
      "Release & launch management",
      "Discovery to delivery",
      "Vendor & program management",
    ],
  },
  {
    title: "Data-Driven Decisions",
    icon: BarChart3,
    gradient: "from-[#6C63FF] to-[#00E0FF]",
    skills: [
      "Metrics & KPI definition",
      "Experimentation & A/B testing",
      "Product analytics",
      "Customer & user research",
      "ROI & impact measurement",
    ],
  },
];

function SkillCard({ group, index }: { group: SkillGroup; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const Icon = group.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.15 }}
      className="group"
    >
      <div className="relative bg-card border border-card-border rounded-lg p-6 md:p-8 h-full hover-elevate">
        <div className="flex items-center gap-4 mb-5">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ duration: 0.3 }}
            className={`w-12 h-12 shrink-0 rounded-lg bg-gradient-to-br ${group.gradient} flex items-center justify-center`}
          >
            <Icon className="h-6 w-6 text-white" />
          </motion.div>
          <h3 className="font-heading font-bold text-lg md:text-xl text-foreground">
            {group.title}
          </h3>
        </div>

        <ul className="flex flex-wrap gap-2">
          {group.skills.map((skill) => (
            <li
              key={skill}
              className="text-xs md:text-sm rounded-full border border-border bg-background/50 px-3 py-1 text-muted-foreground"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export default function SkillsSection() {
  return (
    <section className="py-16 md:py-24 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            Leadership{" "}
            <span className="bg-gradient-to-r from-[#6C63FF] to-[#00E0FF] bg-clip-text text-transparent">
              Skills
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            How I lead teams, shape strategy, and ship products that move the numbers
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {skillGroups.map((group, index) => (
            <SkillCard key={group.title} group={group} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
