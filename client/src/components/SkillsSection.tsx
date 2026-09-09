import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import {
  Compass,
  Search,
  Users,
  Handshake,
  Rocket,
  TrendingUp,
  BarChart3,
  ShieldCheck,
  Check,
} from "lucide-react";

type Level = "Expert" | "Advanced" | "Proficient";

interface Competency {
  title: string;
  category: "Strategy" | "Leadership" | "Execution" | "Data & AI";
  level: Level;
  icon: typeof Compass;
  gradient: string;
  summary: string;
  skills: string[];
}

const competencies: Competency[] = [
  {
    title: "Product Strategy & Vision",
    category: "Strategy",
    level: "Expert",
    icon: Compass,
    gradient: "from-[#6C63FF] to-[#00E0FF]",
    summary:
      "Setting a clear direction and deciding where to invest for the biggest outcome.",
    skills: [
      "Product vision & narrative",
      "Multi-year roadmapping",
      "Portfolio & investment prioritization",
      "Market & competitive analysis",
      "Business cases & ROI models",
      "Pricing & packaging",
      "Build / buy / partner decisions",
    ],
  },
  {
    title: "Discovery & Customer Insight",
    category: "Strategy",
    level: "Expert",
    icon: Search,
    gradient: "from-[#00E0FF] to-[#6C63FF]",
    summary:
      "Staying close to real users so the team builds what actually matters.",
    skills: [
      "Continuous product discovery",
      "Customer & stakeholder interviews",
      "Jobs-to-be-Done framing",
      "Opportunity solution trees",
      "Usability & concept testing",
      "Win / loss analysis",
      "Segmentation & personas",
    ],
  },
  {
    title: "Team Leadership & Culture",
    category: "Leadership",
    level: "Expert",
    icon: Users,
    gradient: "from-[#6C63FF] to-[#0B1B32]",
    summary:
      "Building high-trust product teams that do their best work and grow.",
    skills: [
      "Cross-functional team leadership",
      "Hiring & onboarding PMs",
      "Coaching & career development",
      "Org design for product",
      "Psychological safety",
      "Conflict resolution",
      "Distributed & remote teams",
    ],
  },
  {
    title: "Stakeholder & Executive Management",
    category: "Leadership",
    level: "Expert",
    icon: Handshake,
    gradient: "from-[#0B1B32] to-[#00E0FF]",
    summary:
      "Aligning leadership, clients, and partners around one plan and keeping them there.",
    skills: [
      "C-suite & executive alignment",
      "Board & investor updates",
      "Client & partner relationships",
      "Influence without authority",
      "Negotiation & trade-off framing",
      "Executive storytelling",
      "Expectation management",
    ],
  },
  {
    title: "Execution & Delivery",
    category: "Execution",
    level: "Expert",
    icon: Rocket,
    gradient: "from-[#00E0FF] to-[#0B1B32]",
    summary: "Turning strategy into shipped product on a predictable cadence.",
    skills: [
      "0 to 1 product delivery",
      "Agile & SAFe at scale",
      "Release & launch management",
      "Program & dependency management",
      "Risk identification & mitigation",
      "Quality bar & definition of done",
      "Vendor & partner delivery",
    ],
  },
  {
    title: "Go-to-Market & Growth",
    category: "Execution",
    level: "Advanced",
    icon: TrendingUp,
    gradient: "from-[#6C63FF] to-[#00E0FF]",
    summary: "Landing launches and compounding adoption after day one.",
    skills: [
      "GTM strategy & positioning",
      "Launch planning & sequencing",
      "Sales & CS enablement",
      "Activation & onboarding funnels",
      "Retention & lifecycle programs",
      "Pricing & packaging experiments",
      "Product-led growth motions",
    ],
  },
  {
    title: "Data-Driven Decision Making",
    category: "Data & AI",
    level: "Advanced",
    icon: BarChart3,
    gradient: "from-[#00E0FF] to-[#6C63FF]",
    summary:
      "Making the numbers the tie-breaker instead of the loudest opinion.",
    skills: [
      "North Star & KPI trees",
      "Experimentation & A/B testing",
      "Funnel & cohort analytics",
      "SQL & self-serve BI",
      "Forecasting & impact modeling",
      "Instrumentation & tracking plans",
      "Insight-to-action loops",
    ],
  },
  {
    title: "Enterprise AI & Governance",
    category: "Data & AI",
    level: "Expert",
    icon: ShieldCheck,
    gradient: "from-[#6C63FF] to-[#0B1B32]",
    summary:
      "Shipping AI into regulated enterprises without breaking trust or compliance.",
    skills: [
      "AI / ML product strategy",
      "LLM & automation use-case scoping",
      "Governance, risk & compliance frameworks",
      "Responsible AI & data ethics",
      "Model evaluation & guardrails",
      "50+ enterprise system integrations",
      "Security & audit readiness",
    ],
  },
];

const toolkit = [
  "OKRs",
  "RICE",
  "JTBD",
  "North Star Framework",
  "Opportunity Solution Trees",
  "Kano",
  "MoSCoW",
  "Story Mapping",
  "Dual-Track Agile",
  "SAFe",
  "Scrum",
  "Kanban",
  "Jira",
  "Confluence",
  "Aha!",
  "Productboard",
  "Figma",
  "Miro",
  "Amplitude",
  "Mixpanel",
  "GA4",
  "Looker",
  "SQL",
  "LaunchDarkly",
  "Optimizely",
  "Notion",
  "Linear",
];

const FILTERS = [
  "All",
  "Strategy",
  "Leadership",
  "Execution",
  "Data & AI",
] as const;

const levelStyles: Record<Level, string> = {
  Expert: "bg-[#6C63FF]/15 text-[#8b83ff] border-[#6C63FF]/30",
  Advanced: "bg-[#00E0FF]/10 text-[#00E0FF] border-[#00E0FF]/30",
  Proficient: "bg-muted text-muted-foreground border-border",
};

export default function SkillsSection() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");

  const visible = useMemo(
    () =>
      filter === "All"
        ? competencies
        : competencies.filter((c) => c.category === filter),
    [filter],
  );

  const totalSkills = competencies.reduce((n, c) => n + c.skills.length, 0);

  return (
    <section className="bg-muted/30 py-16 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-10 max-w-2xl text-center md:mb-14"
        >
          <h2 className="mb-4 font-heading text-3xl font-bold text-foreground md:text-4xl lg:text-5xl">
            Leadership{" "}
            <span className="bg-gradient-to-r from-[#6C63FF] to-[#00E0FF] bg-clip-text text-transparent">
              Skills
            </span>
          </h2>
          <p className="text-lg text-muted-foreground">
            {competencies.length} competency areas &middot; {totalSkills}+
            capabilities across strategy, people, delivery, and AI — how I
            actually lead product work day to day.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex flex-wrap justify-center gap-2 md:mb-12"
        >
          {FILTERS.map((f) => {
            const count =
              f === "All"
                ? competencies.length
                : competencies.filter((c) => c.category === f).length;
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                data-testid={`skills-filter-${f
                  .toLowerCase()
                  .replace(/[^a-z]+/g, "-")}`}
                className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                  filter === f
                    ? "border-transparent bg-gradient-to-r from-[#6C63FF] to-[#00E0FF] text-white"
                    : "border-border bg-background/50 text-muted-foreground hover:text-foreground"
                }`}
              >
                {f}
                <span
                  className={`ml-1.5 text-xs ${
                    filter === f ? "text-white/70" : "text-muted-foreground/60"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </motion.div>

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={`${filter}-${item.title}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: (index % 3) * 0.06 }}
                className="flex h-full flex-col rounded-xl border border-card-border bg-card p-6 md:p-7 hover-elevate"
              >
                <div className="mb-4 flex items-start gap-4">
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${item.gradient}`}
                  >
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-heading text-base font-bold leading-snug text-foreground md:text-lg">
                      {item.title}
                    </h3>
                    <span
                      className={`mt-1 inline-block rounded-full border px-2 py-0.5 text-[11px] font-semibold ${levelStyles[item.level]}`}
                    >
                      {item.level}
                    </span>
                  </div>
                </div>

                <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
                  {item.summary}
                </p>

                <ul className="mt-auto grid gap-2">
                  {item.skills.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-start gap-2 text-sm text-foreground/90"
                    >
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#00E0FF]" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mt-12 max-w-5xl rounded-xl border border-card-border bg-card p-6 md:mt-16 md:p-8"
        >
          <h3 className="mb-4 text-center font-heading text-sm font-bold uppercase tracking-wide text-muted-foreground">
            Frameworks &amp; Tools I work with
          </h3>
          <div className="flex flex-wrap justify-center gap-2">
            {toolkit.map((tool) => (
              <span
                key={tool}
                className="rounded-md border border-border bg-background/50 px-2.5 py-1 text-xs text-muted-foreground"
              >
                {tool}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
