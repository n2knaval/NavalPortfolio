import { motion } from "framer-motion";
import { useState } from "react";
import ProductCard from "./ProductCard";
import { Button } from "@/components/ui/button";

const products = {
  B2B: [
    {
      title: "TED - AI Governance Platform",
      description:
        "AI-powered governance automation and compliance suite integrating 50+ enterprise systems to streamline decision-making and ensure regulatory compliance.",
      metrics: [
        "60% reduction in governance time",
        "80% less manual KPI search time",
        "5 enterprise customers",
      ],
    },
    {
      title: "autoMagiQ - AI Test Automation Platform",
      description:
        "No-code AI test automation platform. Its agents generate tests, run them, repair broken ones and trace root causes.",
      metrics: [
        "75% less regression effort",
        "40% lower infrastructure cost",
        "6 enterprise customers",
      ],
    },
    {
      title: "Agentic Commerce for Hospitality",
      description:
        "AI booking and commerce platform for premium venues. Headed the product as de facto Head of Products.",
      metrics: [
        "GPT-4 and RAG booking assistant",
        "AI voice bot",
        "AI dynamic pricing engine",
      ],
    },
    {
      title: "FinTech | B2B Lending Platform",
      description:
        "Comprehensive FinTech suite enabling real estate lenders to manage loan eligibility, underwriting, onboarding, and disbursement through a secure and compliant digital platform.",
      metrics: [
        "Built loan pricing & eligibility engine",
        "Enabled secure borrower data workflows",
        "Automated compliance & documentation checks",
      ],
    },
    {
      title: "FlexCount - Inventory Auditing",
      description:
        "AI-powered inventory auditing platform for retail enterprises, reducing manual effort and improving accuracy through intelligent automation.",
      metrics: [
        "85% reduction in audit time",
        "99.9% accuracy rate",
        "Real-time inventory tracking",
      ],
    },
  ],
  B2C: [
    {
      title: "Crypto Trading Platform",
      description:
        "Algorithmic trading product bridging consumer tech and finance, automating cryptocurrency trading strategies.",
      metrics: [
        "Automated trading algorithms",
        "Real-time market analysis",
        "Risk management tools",
      ],
    },
  ],
  Gaming: [
    {
      title: "VR & eSports Applications",
      description:
        "Immersive gaming experiences with motion interaction and real-time performance, delivering engaging VR and eSports platforms.",
      metrics: [
        "100K+ active users",
        "Immersive VR experiences",
        "Real-time multiplayer",
      ],
    },
    {
      title: "HD Mobile & iPad Games",
      description:
        "Cross-platform consumer entertainment apps with high-definition graphics and engaging gameplay mechanics.",
      metrics: [
        "1M+ downloads",
        "4.5+ star rating",
        "Cross-platform support",
      ],
    },
  ],
};

type Category = "All" | "B2B" | "B2C" | "Gaming";

export default function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const categories: Category[] = ["All", "B2B", "B2C", "Gaming"];

  const filteredProducts =
    activeCategory === "All"
      ? [...products.B2B, ...products.B2C, ...products.Gaming]
      : products[activeCategory];

  return (
    <section className="py-16 md:py-24 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            Product{" "}
            <span className="bg-gradient-to-r from-[#6C63FF] to-[#00E0FF] bg-clip-text text-transparent">
              Portfolio
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Spanning enterprise platforms, consumer automation, and immersive gaming experiences
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? "default" : "outline"}
                onClick={() => setActiveCategory(category)}
                data-testid={`button-filter-${category.toLowerCase()}`}
                className={
                  activeCategory === category
                    ? "bg-gradient-to-r from-[#6C63FF] to-[#00E0FF] border-0"
                    : ""
                }
              >
                {category}
              </Button>
            ))}
          </div>
        </motion.div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {filteredProducts.map((product, index) => (
            <motion.div
              key={product.title}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <ProductCard
                title={product.title}
                description={product.description}
                category={
                  products.B2B.includes(product)
                    ? "B2B"
                    : products.B2C.includes(product)
                    ? "B2C"
                    : "Gaming"
                }
                metrics={product.metrics}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
