import { motion } from "framer-motion";
import profileImage from "@assets/1737363599163_(1)_1773222598799.jpeg";
import gameloftLogo from "@assets/gameloft_1773221256285.png";
import twistMobileLogo from "@assets/image_1773221425397.png";
import encoraLogo from "@assets/encora-logo-square_1773221256286.png";
import qentelloLogo from "@assets/qentelli-original_1773221256285.webp";
import questGlobalLogo from "@assets/quest-global-logo.svg";
import { getYearsOfExperience } from "@/lib/experience";
import { Badge } from "@/components/ui/badge";
import { Building2 } from "lucide-react";

const companyTimeline: Array<{
  company: string;
  title: string;
  startYear: number;
  endYear: number | null;
  tags: string[];
  logo?: string;
  wideLogo?: boolean;
}> = [
  {
    company: "Gameloft",
    title: "QA Manager",
    startYear: 2006,
    endYear: 2013,
    tags: ["Gaming", "eSports"],
    logo: gameloftLogo,
  },
  {
    company: "Twist Mobile India",
    title: "Product Head",
    startYear: 2013,
    endYear: 2019,
    tags: ["Gaming", "B2C"],
    logo: twistMobileLogo,
  },
  {
    company: "Encora (Google Pay)",
    title: "Program Manager",
    startYear: 2019,
    endYear: 2021,
    tags: ["B2B Enterprise", "Fintech"],
    logo: encoraLogo,
  },
  {
    company: "Qentelli",
    title: "Senior Product Manager",
    startYear: 2021,
    endYear: 2026,
    tags: ["B2B Enterprise", "AI & Governance"],
    logo: qentelloLogo,
  },
  {
    company: "Quest Global",
    title: "Delivery Manager",
    startYear: 2026,
    endYear: null,
    tags: ["AI/ML Programs", "P&L"],
    logo: questGlobalLogo,
    wideLogo: true,
  },
];

export default function AboutSection() {
  const yearsOfExperience = getYearsOfExperience();

  return (
    <section className="py-16 md:py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-3">
              About Naval
            </h2>
            <div className="w-16 h-1 bg-gradient-to-r from-[#6C63FF] to-[#00E0FF] rounded-full" />
          </motion.div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Column 1: Profile Picture */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex justify-center md:justify-start"
            >
              <div className="relative w-64 h-64">
                <div className="absolute inset-0 bg-gradient-to-br from-[#6C63FF] to-[#00E0FF] rounded-2xl opacity-20 blur-xl" />
                <img
                  src={profileImage}
                  alt="Naval Kishore"
                  className="relative w-full h-full rounded-2xl object-cover shadow-2xl"
                  data-testid="img-profile-naval"
                />
              </div>
            </motion.div>

            {/* Columns 2-3: Description */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="md:col-span-2 space-y-6"
            >
              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm a passionate product leader with over <span className="font-semibold text-foreground">{yearsOfExperience} years</span> of experience transforming ideas into scalable, 
                user-centric products. My journey spans from creating engaging gaming experiences to building 
                enterprise-grade AI and governance platforms.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed">
                What drives me is the intersection of creativity and technology—understanding how to solve real 
                problems for users while maintaining strategic vision for the business. I believe great products 
                come from a deep understanding of user needs, collaborative teams, and a relentless focus on 
                continuous improvement.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="bg-card border border-card-border rounded-lg p-4">
                  <p className="text-sm text-muted-foreground mb-1">Years of Experience</p>
                  <p className="font-heading font-bold text-2xl bg-gradient-to-r from-[#6C63FF] to-[#00E0FF] bg-clip-text text-transparent">
                    {yearsOfExperience}+
                  </p>
                </div>
                <div className="bg-card border border-card-border rounded-lg p-4">
                  <p className="text-sm text-muted-foreground mb-1">Companies</p>
                  <p className="font-heading font-bold text-2xl text-foreground">{companyTimeline.length}</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Growth Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-16 pt-12 border-t border-border"
          >
            <h3 className="font-heading font-bold text-2xl text-foreground mb-8">
              Career <span className="bg-gradient-to-r from-[#6C63FF] to-[#00E0FF] bg-clip-text text-transparent">Growth</span>
            </h3>

            <div className="relative">
              {/* Timeline line */}
              <div className="absolute top-16 left-0 right-0 h-1 bg-gradient-to-r from-[#6C63FF] via-[#00E0FF] to-[#6C63FF] hidden md:block" />

              {/* Timeline items */}
              <div className="grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-4">
                {companyTimeline.map((item, index) => (
                  <motion.div
                    key={item.company}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="relative pt-20"
                  >
                    {/* Timeline dot */}
                    <div className="absolute w-4 h-4 bg-white border-3 border-primary rounded-full top-14 left-0 md:left-1/2 md:-translate-x-1/2 hidden md:block" />

                    {/* Card */}
                    <div className="bg-card border border-card-border rounded-lg p-3 hover-elevate h-full">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-heading font-bold text-sm text-foreground flex-1">
                          {item.company}
                        </h4>
                        {item.logo ? (
                          <img
                            src={item.logo}
                            alt={item.company}
                            onError={(e) => {
                              e.currentTarget.style.display = "none";
                              e.currentTarget.nextElementSibling?.classList.remove("hidden");
                            }}
                            className={`h-6 object-contain flex-shrink-0 ${item.wideLogo ? "w-14 rounded-sm bg-[#662a53] p-1" : "w-6"}`}
                            data-testid={`logo-${item.company.toLowerCase().replace(/\s+/g, '-')}`}
                          />
                        ) : null}
                        <Building2 className={`h-5 w-5 flex-shrink-0 text-primary ${item.logo ? "hidden" : ""}`} />
                      </div>
                      <p className="text-xs text-muted-foreground font-medium mb-2">
                        {item.title}
                      </p>
                      <p className="text-xs font-semibold text-primary mb-3">
                        {item.startYear}–{item.endYear || "Present"}
                      </p>
                      <div className="flex flex-wrap gap-1">
                        {item.tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="secondary"
                            className="text-xs"
                            data-testid={`tag-${tag.toLowerCase().replace(/\s+/g, '-')}`}
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
