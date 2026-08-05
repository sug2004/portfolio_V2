import { currentFocus } from "@/data/portfolio";
import { Panel, PanelHeader } from "./ui";

export default function CurrentlyWorkingOn() {
  return (
    <section id="about" className="scroll-mt-24">
      <Panel className="h-full">
        <PanelHeader>currently_working_on</PanelHeader>
        <div className="p-5">
          <p className="text-xs text-term-muted">// Current Focus</p>
          <ul className="mt-3 space-y-2.5">
            {currentFocus.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-sm text-term-text"
              >
                <span className="text-term-green">&gt;</span>
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs text-term-text">
            sugrish@dev:~$ <span className="cursor-caret h-3 align-middle" />
          </p>
        </div>
      </Panel>
    </section>
  );
}
