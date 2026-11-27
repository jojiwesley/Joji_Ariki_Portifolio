import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import ProjectsSection from "./components/ProjectsSection";
import { SHOW_PROJECTS } from "./config/features";
import TechMatrixSection from "./components/TechMatrixSection";
import ContactSection from "./components/ContactSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      {SHOW_PROJECTS && <AboutSection />}
      <ProjectsSection />
      <TechMatrixSection />
      <ContactSection />
    </main>
  );
}
