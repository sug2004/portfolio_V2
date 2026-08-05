import { githubStats } from "@/data/portfolio";
import { Panel, PanelHeader } from "./ui";

export default function GithubStats() {
  return (
    <section id="skills" className="scroll-mt-24">
      <Panel className="h-full">
        <PanelHeader>github_stats</PanelHeader>

        <div className="grid grid-cols-2 gap-5 p-5">
          <div>
            <p className="text-xs text-term-muted">Repositories</p>
            <p className="text-xl font-semibold text-term-text">
              {githubStats.repositories}
            </p>
          </div>
          <div>
            <p className="text-xs text-term-muted">Stars</p>
            <p className="text-xl font-semibold text-term-text">
              {githubStats.stars}
            </p>
          </div>
          <div>
            <p className="text-xs text-term-muted">Followers</p>
            <p className="text-xl font-semibold text-term-text">
              {githubStats.followers}
            </p>
          </div>
          <div>
            <p className="text-xs text-term-muted">Contributions</p>
            <p className="text-[11px] text-term-faint mb-1.5">This Year</p>
            <div className="flex gap-1">
              {githubStats.contributionLevels.map((lvl, i) => (
                <span
                  key={i}
                  className="h-3 w-3 rounded-[2px]"
                  style={{
                    backgroundColor:
                      lvl === 0
                        ? "#152019"
                        : lvl === 1
                        ? "#1f4a30"
                        : lvl === 2
                        ? "#2c8a4f"
                        : "#3ef07f",
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-term-border p-5">
          <p className="mb-3 text-xs text-term-muted">Top Languages</p>
          <ul className="space-y-2.5">
            {githubStats.languages.map((lang) => (
              <li key={lang.label} className="flex items-center gap-3">
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: lang.color }}
                />
                <span className="w-20 shrink-0 text-xs text-term-text">
                  {lang.label}
                </span>
                <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-term-bg">
                  <span
                    className="block h-full rounded-full"
                    style={{
                      width: `${lang.value}%`,
                      backgroundColor: lang.color,
                    }}
                  />
                </span>
                <span className="w-10 shrink-0 text-right text-xs text-term-muted">
                  {lang.value}%
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-term-border px-5 py-3">
          <a
            href="https://github.com/sug2004"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-term-green hover:text-term-greenBright"
          >
            &gt;_ view_github_profile
          </a>
        </div>
      </Panel>
    </section>
  );
}
