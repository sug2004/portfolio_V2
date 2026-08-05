import { profile } from "@/data/portfolio";
import { Panel, PanelHeader, TermButton } from "./ui";
import SkillsPanel from "./SkillsPanel";

export default function Hero() {
  return (
    <section id="home" className="scroll-mt-24">
      <Panel className="overflow-hidden">
        <PanelHeader>whoami</PanelHeader>

        <div className="grid grid-cols-1 gap-8 p-5 sm:p-8 lg:grid-cols-[1.2fr_1fr] lg:gap-10">
          {/* Left: intro text */}
          <div className="flex flex-col justify-center">
            <p className="text-lg sm:text-xl text-term-text">Hi, I&apos;m</p>
            <h1 className="mt-1 text-4xl sm:text-5xl md:text-6xl font-extrabold text-term-green text-glow leading-tight">
              {profile.name}
              <span className="cursor-caret h-9 sm:h-11 ml-1 align-middle" />
            </h1>

            <p className="mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-term-muted">
              I build scalable backend systems, AI-powered applications,
              <br className="hidden sm:block" />
              and intelligent solutions
              <br className="hidden sm:block" />
              that solve real-world problems.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <TermButton href="#projects" variant="solid">
                view_projects
              </TermButton>
              <TermButton href={profile.resumeUrl} variant="outline">
                download_resume
              </TermButton>
            </div>
          </div>

          {/* Right: skills panel */}
          <SkillsPanel />
        </div>
      </Panel>
    </section>
  );
}
