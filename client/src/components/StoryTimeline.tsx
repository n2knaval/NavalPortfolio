import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { timelineData, type TimelineStage } from "@/lib/experience";
import { Gamepad2, Cog, Sparkles } from "lucide-react";

const icons = [Gamepad2, Cog, Sparkles];

function StageCard({ stage, index }: { stage: TimelineStage; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const Icon = icons[index % icons.length];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="group relative"
    >
      <div className="relative bg-card border border-card-border rounded-lg p-6 h-full hover-elevate">
        <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${stage.gradient} rounded-l-lg`} />
        
        <div className="flex items-start gap-4 mb-4">
          <div className={`p-4 rounded-lg bg-gradient-to-br ${stage.gradient} flex-shrink-0 flex items-center justify-center min-h-24 min-w-24`}>
            {stage.logoUrl ? (
              <img 
                src={stage.logoUrl} 
                alt={stage.company}
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.nextElementSibling?.classList.remove('hidden');
                }}
                className="h-16 w-16 object-contain"
                data-testid={`logo-${stage.company.toLowerCase().replace(/\s+/g, '-')}`}
              />
            ) : null}
            <Icon className={`h-8 w-8 text-white ${stage.logoUrl ? 'hidden' : ''}`} />
          </div>
          <div className="flex-1">
            <h3 className="font-heading font-bold text-2xl text-foreground mb-1">
              {stage.title}
            </h3>
            <p className="text-muted-foreground font-medium">{stage.company}</p>
            <p className="text-sm text-muted-foreground mt-1">{stage.period}</p>
          </div>
        </div>

        <p className="text-foreground mb-4 leading-relaxed">{stage.description}</p>

        <div className="mb-4 bg-muted/50 rounded p-3">
          <p className="text-sm font-semibold text-foreground mb-2">Leadership Journey:</p>
          <div className="space-y-1">
            {stage.roles.map((role, idx) => (
              <div key={idx} className="text-sm text-muted-foreground">
                <span className="font-medium text-foreground">{role.position}</span>
                <span className="text-xs ml-2">
                  ({role.startYear} {role.endYear ? `- ${role.endYear}` : '- Present'})
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <div>
            <span className="text-sm font-semibold text-primary">Expertise:</span>
            <p className="text-sm text-muted-foreground mt-1">{stage.expertise}</p>
          </div>
          <div>
            <span className="text-sm font-semibold text-accent">Impact:</span>
            <p className="text-sm text-muted-foreground mt-1">{stage.impact}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function StoryTimeline() {
  return (
    <section className="py-16 md:py-24 lg:py-32 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            My Story — From{" "}
            <span className="bg-gradient-to-r from-[#6C63FF] to-[#00E0FF] bg-clip-text text-transparent">
              Play to Precision
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A journey of transformation across five distinct chapters
          </p>
        </motion.div>

        <div className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {timelineData.map((stage, index) => (
              <StageCard key={stage.id} stage={stage} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
