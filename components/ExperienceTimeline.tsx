import { experience } from "@/data/portfolio";
import { Panel, PanelHeader } from "./ui";

export default function ExperienceTimeline() {
  return (
    <section id="experience" className="scroll-mt-24">
      <Panel>
        <PanelHeader>experience_timeline</PanelHeader>
        <ol className="space-y-6 p-5">
          {experience.map((item, i) => (
            <li key={i} className="relative pl-6">
              <span className="absolute left-0 top-1.5 h-2.5 w-2.5 rounded-full bg-term-green shadow-glow" />
              {i !== experience.length - 1 && (
                <span className="absolute left-[4.5px] top-4 h-[calc(100%+12px)] w-px bg-term-border2" />
              )}
              <p className="text-[11px] text-term-muted">{item.period}</p>
              <p className="mt-0.5 text-sm font-medium text-term-text">{item.title}</p>
              <ul className="mt-2 space-y-1">
                {item.points.map((point, j) => (
                  <li key={j} className="flex gap-2 text-xs text-term-muted leading-relaxed">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-term-green/60" />
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </Panel>
    </section>
  );
}
