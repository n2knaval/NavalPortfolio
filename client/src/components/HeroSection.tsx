import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Download, FolderOpen } from "lucide-react";
import { getYearsOfExperience } from "@/lib/experience";
import { useLocation } from "wouter";

export default function HeroSection() {
  const [, navigate] = useLocation();

  function scrollToStory() {
    const el = document.querySelector("#story");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-[#0B1B32] via-[#1a2744] to-[#6C63FF]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(108,99,255,0.1),transparent_50%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0B1B3210_1px,transparent_1px),linear-gradient(to_bottom,#0B1B3210_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-5xl mx-auto text-center"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-heading font-bold text-3xl md:text-5xl lg:text-6xl text-white mb-8 leading-normal"
          >
            Bridging{" "}
            <span className="bg-gradient-to-r from-[#00E0FF] to-[#6C63FF] bg-clip-text text-transparent">
              Creativity & Intelligence
            </span>{" "}
            Through Product Innovation
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-base md:text-lg text-white/80 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Product leader with <span className="font-semibold text-[#00E0FF]">{getYearsOfExperience()}+ years</span> in technology, building enterprise AI products like TED and autoMagiQ, with experience across <span className="font-semibold text-white/90">B2B, B2C & Gaming</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center flex-wrap"
          >
            <Button
              size="lg"
              className="bg-gradient-to-r from-[#6C63FF] to-[#00E0FF] hover:from-[#5852ee] hover:to-[#00c8e6] text-white border-0 shadow-lg shadow-[#6C63FF]/30 min-w-[200px]"
              data-testid="button-explore-journey"
              onClick={scrollToStory}
            >
              Explore My Journey
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 min-w-[200px]"
              data-testid="button-my-projects"
              onClick={() => navigate("/projects")}
            >
              <FolderOpen className="mr-2 h-5 w-5" />
              My Projects
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 min-w-[200px]"
              data-testid="button-download-resume"
              onClick={() => console.log("Download Resume clicked")}
            >
              <Download className="mr-2 h-5 w-5" />
              Download Resume
            </Button>
          </motion.div>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="text-white/40"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M12 5v14M19 12l-7 7-7-7" />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
