import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { getYearsOfExperience } from "@/lib/experience";

function Counter({
  value,
  prefix = "",
  suffix = "",
}: {
  value: number;
  prefix?: string;
  suffix?: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const increment = end / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <span ref={ref} className="font-mono font-bold text-4xl md:text-5xl">
      {prefix}
      {count}
      {suffix}
    </span>
  );
}

export default function StatsCounter() {
  const yearsOfExperience = getYearsOfExperience();
  
  const stats = [
    { value: yearsOfExperience, suffix: "+", label: "Years in Technology & Product" },
    { value: 4, suffix: "", label: "Enterprise Platforms Delivered" },
    { value: 6, suffix: "+", label: "B2C Applications Deployed" },
    { value: 6, prefix: "$", suffix: "M", label: "Saved per Year for a Telecom Client" },
    { value: 75, suffix: "%", label: "Reduction in Manual QA Efforts" },
    { value: 1, prefix: "", suffix: "M+", label: "Consumer App Downloads" },
  ];

  return (
    <section className="py-16 md:py-24 lg:py-32 bg-gradient-to-br from-[#0B1B32] to-[#1a2744] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(108,99,255,0.15),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(0,224,255,0.1),transparent_50%)]" />

      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-white mb-4">
            Impact by the{" "}
            <span className="bg-gradient-to-r from-[#6C63FF] to-[#00E0FF] bg-clip-text text-transparent">
              Numbers
            </span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Measurable results across product development and innovation
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="bg-gradient-to-r from-[#6C63FF] to-[#00E0FF] bg-clip-text text-transparent mb-3">
                <Counter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
              </div>
              <p className="text-white/80 text-sm md:text-base">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
