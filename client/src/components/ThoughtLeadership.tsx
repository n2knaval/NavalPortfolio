import { motion } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Clock } from "lucide-react";

const articles = [
  {
    id: 1,
    title: "Building Trust with AI Governance Frameworks",
    category: "AI & Enterprise",
    excerpt:
      "Exploring how AI-powered governance systems can build organizational trust while ensuring compliance and transparency in decision-making processes.",
    readTime: "8 min read",
    gradient: "from-[#0B1B32] to-[#1a2744]",
  },
  {
    id: 2,
    title: "Designing No-Code Tools for Non-Technical Users",
    category: "Product Strategy",
    excerpt:
      "Best practices for creating intuitive, self-service automation platforms that empower business users without technical expertise.",
    readTime: "6 min read",
    gradient: "from-[#6C63FF] to-[#8b83ff]",
  },
  {
    id: 3,
    title: "What Gaming Taught Me About User Retention",
    category: "Gaming & UX",
    excerpt:
      "Lessons from game design that transform how we build engaging B2C and B2B products with high user retention and satisfaction.",
    readTime: "7 min read",
    gradient: "from-[#00E0FF] to-[#00b8cc]",
  },
  {
    id: 4,
    title: "The Future of Enterprise Automation with AI",
    category: "AI & Enterprise",
    excerpt:
      "How artificial intelligence is reshaping enterprise workflows and what product leaders need to know about building AI-first platforms.",
    readTime: "9 min read",
    gradient: "from-[#0B1B32] to-[#1a2744]",
  },
  {
    id: 5,
    title: "From Idea to Impact: Product Roadmap Strategies",
    category: "Product Strategy",
    excerpt:
      "Proven strategies for creating product roadmaps that align stakeholders, deliver value, and drive measurable business outcomes.",
    readTime: "10 min read",
    gradient: "from-[#6C63FF] to-[#8b83ff]",
  },
  {
    id: 6,
    title: "Immersive Experiences: VR and Beyond",
    category: "Gaming & UX",
    excerpt:
      "The evolution of immersive gaming experiences and how VR technology is creating new opportunities for engagement and storytelling.",
    readTime: "5 min read",
    gradient: "from-[#00E0FF] to-[#00b8cc]",
  },
];

type ArticleCategory = "All" | "AI & Enterprise" | "Product Strategy" | "Gaming & UX";

export default function ThoughtLeadership() {
  const [activeCategory, setActiveCategory] = useState<ArticleCategory>("All");

  const categories: ArticleCategory[] = [
    "All",
    "AI & Enterprise",
    "Product Strategy",
    "Gaming & UX",
  ];

  const filteredArticles =
    activeCategory === "All"
      ? articles
      : articles.filter((article) => article.category === activeCategory);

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
            Thought{" "}
            <span className="bg-gradient-to-r from-[#6C63FF] to-[#00E0FF] bg-clip-text text-transparent">
              Leadership
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Insights on AI, product strategy, and user experience design
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? "default" : "outline"}
                onClick={() => setActiveCategory(category)}
                data-testid={`button-category-${category.toLowerCase().replace(/\s+/g, '-')}`}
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
          {filteredArticles.map((article, index) => (
            <motion.div
              key={article.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group bg-card border border-card-border rounded-lg overflow-hidden hover-elevate"
              data-testid={`card-article-${article.id}`}
            >
              <div className={`h-2 bg-gradient-to-r ${article.gradient}`} />
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <Badge variant="secondary">{article.category}</Badge>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Clock className="h-3.5 w-3.5 mr-1" />
                    {article.readTime}
                  </div>
                </div>

                <h3 className="font-heading font-bold text-xl text-foreground mb-3 group-hover:text-primary transition-colors">
                  {article.title}
                </h3>

                <p className="text-muted-foreground mb-4 leading-relaxed line-clamp-3">
                  {article.excerpt}
                </p>

                <div className="flex items-center text-primary font-medium group-hover:gap-2 transition-all">
                  Read article
                  <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
