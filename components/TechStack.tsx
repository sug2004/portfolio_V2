import { techSkills } from "@/data/portfolio";
import { Panel, PanelHeader } from "./ui";

export default function TechStack() {
  return (
    <section id="skills" className="scroll-mt-24">
      <Panel>
        <PanelHeader dots>tech_stack --list</PanelHeader>
        <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 lg:grid-cols-3">
          {techSkills.map((group) => (
            <div key={group.category}>
              <p className="mb-2 text-xs text-term-green">
                <span className="text-term-muted">&gt;_</span> {group.category}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded border border-term-border2 bg-term-bg/60 px-2 py-1 text-[11px] text-term-muted hover:border-term-green hover:text-term-green transition-colors duration-150"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </section>
  );
}
