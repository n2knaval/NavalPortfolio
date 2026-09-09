import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import StoryTimeline from "@/components/StoryTimeline";
import PortfolioSection from "@/components/PortfolioSection";
import ExpertiseGrid from "@/components/ExpertiseGrid";
import CredentialsSection from "@/components/CredentialsSection";
import StatsCounter from "@/components/StatsCounter";
import ThoughtLeadership from "@/components/ThoughtLeadership";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <StatsCounter />
        <AboutSection />
        <div id="skills">
          <SkillsSection />
        </div>
        <div id="story">
          <StoryTimeline />
        </div>
        <div id="portfolio">
          <PortfolioSection />
        </div>
        <div id="expertise">
          <ExpertiseGrid />
        </div>
        <CredentialsSection />
        <div id="insights">
          <ThoughtLeadership />
        </div>
        <div id="contact">
          <ContactSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
