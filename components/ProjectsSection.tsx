"use client";

import { useRef } from "react";
import {
  Brain,
  ScanLine,
  Code2,
  Database,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
} from "lucide-react";
import { projects, Project } from "@/data/portfolio";
import { Panel, PanelHeader, Tag } from "./ui";

const iconMap: Record<string, typeof Brain> = {
  brain: Brain,
  scan: ScanLine,
  code: Code2,
  database: Database,
};

function ProjectCard({ project }: { project: Project }) {
  const Icon = iconMap[project.icon] ?? Code2;
  return (
    <div className="flex w-[85vw] shrink-0 snap-start flex-col rounded-lg border border-term-border bg-term-panel2 p-5 sm:w-[360px]">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg border border-term-border2 bg-term-bg text-term-green">
        <Icon size={20} strokeWidth={1.5} />
      </div>
      <h3 className="text-base font-semibold text-term-green">
        {project.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-term-muted">
        {project.description}
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.stack.map((s) => (
          <Tag key={s}>{s}</Tag>
        ))}
      </div>
      <div className="mt-5 flex gap-4 text-xs text-term-muted">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            className="flex items-center gap-1.5 transition-colors hover:text-term-green"
          >
            <span className="text-term-faint">&gt;_</span> live_demo
            <ExternalLink size={12} />
          </a>
        )}
        {project.githubUrl && (
          <a
            href={project.githubUrl}
            className="flex items-center gap-1.5 transition-colors hover:text-term-green"
          >
            <span className="text-term-faint">&gt;_</span> github
            <Github size={12} />
          </a>
        )}
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 1 | -1) => {
    trackRef.current?.scrollBy({
      left: dir * 380,
      behavior: "smooth",
    });
  };

  return (
    <section id="projects" className="scroll-mt-24 mt-6">
      <Panel>
        <div className="flex items-center justify-between border-b border-term-border px-4 py-3 sm:px-5">
          <p className="flex items-center gap-2 text-xs sm:text-sm text-term-green">
            <span className="text-term-muted">&gt;_</span> featured_projects
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => scroll(-1)}
              aria-label="Previous project"
              className="flex h-7 w-7 items-center justify-center rounded border border-term-border2 text-term-muted transition-colors hover:border-term-green hover:text-term-green"
            >
              <ChevronLeft size={14} />
            </button>
            <button
              onClick={() => scroll(1)}
              aria-label="Next project"
              className="flex h-7 w-7 items-center justify-center rounded border border-term-border2 text-term-muted transition-colors hover:border-term-green hover:text-term-green"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="flex gap-4 overflow-x-auto scroll-smooth p-5 snap-x snap-mandatory"
        >
          {projects.map((p) => (
            <ProjectCard key={p.title} project={p} />
          ))}
        </div>
      </Panel>
    </section>
  );
}
