import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Building2, Users, Gamepad2 } from "lucide-react";

const expertise = [
  {
    domain: "B2B",
    icon: Building2,
    strength: "Strategy, Compliance, Enterprise AI",
    example: "TED, GIF, FlexCount",
    gradient: "from-[#0B1B32] to-[#1a2744]",
    description: "Building scalable enterprise solutions with AI-driven automation and governance.",
  },
  {
    domain: "B2C",
    icon: Users,
    strength: "User Experience, Engagement, No-Code Design",
    example: "autoMagiQ, Data Visualization",
    gradient: "from-[#6C63FF] to-[#8b83ff]",
    description: "Empowering users with intuitive, self-service automation and analytics tools.",
  },
  {
    domain: "Gaming",
    icon: Gamepad2,
    strength: "Immersion, Creativity, Real-Time Performance",
    example: "Twist Mobile, VR Apps",
    gradient: "from-[#00E0FF] to-[#00b8cc]",
    description: "Creating engaging, immersive experiences with cutting-edge gaming technology.",
  },
];

function ExpertiseCard({ item, index }: { item: typeof expertise[0]; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const Icon = item.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
      transition={{ duration: 0.5, delay: index * 0.2 }}
      className="group"
    >
      <div className="relative bg-card border border-card-border rounded-lg p-6 md:p-8 h-full hover-elevate">
        <motion.div
          whileHover={{ scale: 1.1, rotate: 5 }}
          transition={{ duration: 0.3 }}
          className={`w-14 h-14 rounded-lg bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-6 mx-auto`}
        >
          <Icon className="h-7 w-7 text-white" />
        </motion.div>

        <h3 className="font-heading font-bold text-2xl text-foreground text-center mb-2">
          {item.domain}
        </h3>

        <p className="text-sm text-muted-foreground text-center mb-4">{item.strength}</p>

        <p className="text-foreground text-center mb-4 leading-relaxed">{item.description}</p>

        <div className="pt-4 border-t border-border">
          <p className="text-xs text-muted-foreground text-center">
            <span className="font-semibold text-foreground">Examples:</span> {item.example}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

export default function ExpertiseGrid() {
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
            A Product Leader Who Understands{" "}
            <span className="bg-gradient-to-r from-[#6C63FF] to-[#00E0FF] bg-clip-text text-transparent">
              All Sides
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Cross-domain expertise spanning enterprise, consumer, and gaming industries
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {expertise.map((item, index) => (
            <ExpertiseCard key={item.domain} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
