import { skills } from "@/data/portfolio";

export default function SkillsPanel() {
  return (
    <div className="rounded-lg border border-term-border bg-term-panel2 p-5 sm:p-6">
      <div className="mb-5 flex items-center justify-between">
        <p className="flex items-center gap-2 text-xs sm:text-sm text-term-green">
          <span className="text-term-muted">&gt;_</span> skills --all
        </p>
        <span className="hidden sm:flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-term-green/80" />
        </span>
      </div>

      <ul className="space-y-4">
        {skills.map((s) => (
          <li key={s.label}>
            <div className="mb-1.5 flex items-center justify-between text-xs sm:text-sm">
              <span className="text-term-text">{s.label}</span>
              <span className="text-term-muted">{s.value}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-term-greenDim/40">
              <div
                className="h-full rounded-full bg-term-green transition-all duration-700"
                style={{ width: `${s.value}%` }}
              />
            </div>
          </li>
        ))}
      </ul>

      <p className="mt-6 text-xs sm:text-sm text-term-muted">
        Passionate about clean code, automation, and building impact.
      </p>
      <p className="mt-4 text-xs sm:text-sm text-term-text">
        sugrish@dev:~$ <span className="cursor-caret h-3 align-middle" />
      </p>
    </div>
  );
}
