import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";

interface ProductCardProps {
  title: string;
  description: string;
  category: "B2B" | "B2C" | "Gaming";
  metrics?: string[];
  image?: string;
}

const categoryColors = {
  B2B: "bg-[#0B1B32] text-white",
  B2C: "bg-[#6C63FF] text-white",
  Gaming: "bg-[#00E0FF] text-[#0B1B32]",
};

export default function ProductCard({
  title,
  description,
  category,
  metrics = [],
  image,
}: ProductCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className="group relative bg-card border border-card-border rounded-lg overflow-hidden hover:shadow-xl hover:shadow-primary/10"
      data-testid={`card-product-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      {image && (
        <div className="relative h-48 overflow-hidden bg-muted">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card/90 to-transparent" />
        </div>
      )}

      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="font-heading font-bold text-xl text-foreground group-hover:text-primary transition-colors">
            {title}
          </h3>
          <Badge className={`${categoryColors[category]} flex-shrink-0 ml-2`}>{category}</Badge>
        </div>

        <p className="text-muted-foreground mb-4 leading-relaxed line-clamp-3">{description}</p>

        {metrics.length > 0 && (
          <div className="space-y-2 mb-4">
            {metrics.map((metric, index) => (
              <div
                key={index}
                className="flex items-center text-sm text-foreground"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-primary mr-2" />
                {metric}
              </div>
            ))}
          </div>
        )}

        <div className="flex items-center text-primary font-medium group-hover:gap-2 transition-all">
          Learn more
          <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </motion.div>
  );
}
