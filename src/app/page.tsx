import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { SkillsAndTools } from "@/components/portfolio/SkillsAndTools";
import { PortfolioShowcase } from "@/components/portfolio/PortfolioShowcase";
import { Testimonials } from "@/components/portfolio/Testimonials";
import { GetInTouch } from "@/components/portfolio/GetInTouch";
import Footer from "@/components/portfolio/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0A0A0A]">
      <Navbar />
      <Hero />
      <About />
      <PortfolioShowcase />
      <SkillsAndTools />
      <Testimonials />
      <GetInTouch />
      <Footer />
    </main>
  );
}
