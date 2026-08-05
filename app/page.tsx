import Sidebar from "@/components/Sidebar";
import TopNav from "@/components/TopNav";
import Hero from "@/components/Hero";
import ProjectsSection from "@/components/ProjectsSection";
import TechStack from "@/components/TechStack";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import { ContactSection } from "@/components/BlogAndContact";

export default function Home() {
  return (
    <main className="mx-auto max-w-[1536px] px-4 py-6 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6 lg:flex-row">
        <Sidebar activeHref="#home" />

        <div className="min-w-0 flex-1 space-y-6">
          <TopNav />
          <Hero />
          <ProjectsSection />
          <TechStack />

          <ExperienceTimeline />

          <ContactSection />
        </div>
      </div>
    </main>
  );
}
