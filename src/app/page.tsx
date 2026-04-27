import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { SkillsAndTools } from "@/components/portfolio/SkillsAndTools";
import { PortfolioShowcase } from "@/components/portfolio/PortfolioShowcase";
import { Testimonials } from "@/components/portfolio/Testimonials";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0A0A0A]">
      <Hero />
      <About />
      <PortfolioShowcase />
      <SkillsAndTools />
      <Testimonials />
    </main>
  );
}
